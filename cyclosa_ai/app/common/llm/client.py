import json
import os
import re
import logging
from typing import Type, TypeVar, Optional
from pydantic import BaseModel
from app.core.config import settings
from app.core.exceptions import AiServiceUnavailableError

logger = logging.getLogger("cyclosa_ai.llm")
T = TypeVar("T", bound=BaseModel)


class LlmClient:
    """
    LLM Client Wrapper chạy thật (Không Mock):
    1. Google GenAI (google.genai SDK) khi có GEMINI_API_KEY.
    2. LiteLLM + Instructor khi dùng OPENAI_API_KEY hoặc model provider khác.
    """

    @classmethod
    def _prepare_env(cls):
        """Đồng bộ API Keys vào biến môi trường"""
        if settings.GEMINI_API_KEY and not os.environ.get("GEMINI_API_KEY"):
            os.environ["GEMINI_API_KEY"] = settings.GEMINI_API_KEY
        if settings.OPENAI_API_KEY and not os.environ.get("OPENAI_API_KEY"):
            os.environ["OPENAI_API_KEY"] = settings.OPENAI_API_KEY

    @classmethod
    def _normalize_gemini_model(cls, model: str) -> str:
        if model.startswith("gemini/"):
            return model.split("/", 1)[1]
        return model

    @classmethod
    def _build_json_prompt(cls, response_model: Type[T], system_prompt: str, user_prompt: str) -> str:
        schema_json = json.dumps(response_model.model_json_schema(), ensure_ascii=False)
        return (
            f"{system_prompt}\n\n"
            f"BẮT BUỘC trả về duy nhất 1 JSON object hợp lệ tuân thủ đúng JSON Schema sau (không kèm markdown hay giải thích):\n"
            f"{schema_json}\n\n"
            f"{user_prompt}"
        )

    @classmethod
    def _parse_json_response(cls, response_model: Type[T], raw_text: str) -> T:
        cleaned = (raw_text or "").strip()
        cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned)
        cleaned = re.sub(r"\s*```$", "", cleaned)
        return response_model.model_validate_json(cleaned)

    @classmethod
    def generate_structured(
        cls,
        response_model: Type[T],
        system_prompt: str,
        user_prompt: str,
        model: Optional[str] = None,
        temperature: float = 0.2,
        max_retries: int = 2,
    ) -> T:
        """
        Gửi prompt đến LLM thật và nhận về đối tượng Pydantic đã được validate nghiêm ngặt.
        """
        cls._prepare_env()
        selected_model = model or settings.DEFAULT_LLM_MODEL

        gemini_key = settings.GEMINI_API_KEY or os.environ.get("GEMINI_API_KEY")
        openai_key = settings.OPENAI_API_KEY or os.environ.get("OPENAI_API_KEY")

        if not (gemini_key or openai_key):
            raise AiServiceUnavailableError(
                "Chưa cấu hình GEMINI_API_KEY hoặc OPENAI_API_KEY trong biến môi trường."
            )

        last_error: Optional[Exception] = None

        # 1. Gọi trực tiếp Google GenAI SDK khi dùng Gemini (kèm fallback model khi 503/quá tải)
        if gemini_key and ("gemini" in selected_model.lower() or not openai_key):
            try:
                from google import genai
                from google.genai import types

                client = genai.Client(api_key=gemini_key)
                primary_model = cls._normalize_gemini_model(selected_model)
                candidate_models = [primary_model]
                for fb in ("gemini-3.8-flash",):
                    if fb not in candidate_models:
                        candidate_models.append(fb)

                prompt = cls._build_json_prompt(response_model, system_prompt, user_prompt)
                for candidate_model in candidate_models:
                    try:
                        response = client.models.generate_content(
                            model=candidate_model,
                            contents=prompt,
                            config=types.GenerateContentConfig(
                                response_mime_type="application/json",
                                temperature=temperature,
                            ),
                        )
                        return cls._parse_json_response(response_model, response.text)
                    except Exception as model_err:
                        last_error = model_err
                        logger.warning(
                            f"Google GenAI model '{candidate_model}' failed ({model_err}); trying fallback if available."
                        )
            except Exception as e:
                last_error = e
                logger.error(f"Google GenAI invocation failed: {str(e)}", exc_info=True)

        # 2. Thử qua LiteLLM + Instructor nếu có
        try:
            import instructor
            from litellm import completion

            client = instructor.from_litellm(completion)
            return client.chat.completions.create(
                model=selected_model,
                response_model=response_model,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt},
                ],
                temperature=temperature,
                max_retries=max_retries,
                timeout=settings.SYNC_REQUEST_TIMEOUT,
            )
        except ImportError as e:
            if not last_error:
                last_error = e
        except Exception as e:
            last_error = e
            logger.error(f"LiteLLM invocation failed: {str(e)}", exc_info=True)

        raise AiServiceUnavailableError(
            f"Không thể kết nối tới dịch vụ LLM thật ({selected_model}): {last_error}"
        )

    @classmethod
    def generate_structured_from_image(
        cls,
        response_model: Type[T],
        system_prompt: str,
        user_prompt: str,
        image_bytes: bytes,
        mime_type: str = "image/png",
        model: Optional[str] = None,
        temperature: float = 0.1,
    ) -> T:
        """
        Gọi Gemini Multimodal Vision để đọc trực tiếp ảnh scan (CCCD, văn bằng, hợp đồng) và trả về JSON có cấu trúc.
        """
        cls._prepare_env()
        gemini_key = settings.GEMINI_API_KEY or os.environ.get("GEMINI_API_KEY")
        if not gemini_key:
            raise AiServiceUnavailableError(
                "Chưa cấu hình GEMINI_API_KEY để thực hiện OCR Vision trên hình ảnh."
            )

        selected_model = cls._normalize_gemini_model(model or settings.DEFAULT_LLM_MODEL)
        try:
            from google import genai
            from google.genai import types

            client = genai.Client(api_key=gemini_key)
            prompt = cls._build_json_prompt(response_model, system_prompt, user_prompt)
            response = client.models.generate_content(
                model=selected_model,
                contents=[
                    types.Part.from_bytes(data=image_bytes, mime_type=mime_type),
                    prompt,
                ],
                config=types.GenerateContentConfig(
                    response_mime_type="application/json",
                    temperature=temperature,
                ),
            )
            return cls._parse_json_response(response_model, response.text)
        except Exception as e:
            logger.error(f"Google GenAI Vision invocation failed: {str(e)}", exc_info=True)
            raise AiServiceUnavailableError(f"Lỗi khi gọi Gemini Vision OCR: {e}")
