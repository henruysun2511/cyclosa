import math
from typing import List, Optional
from datetime import datetime
import cv2
import numpy as np
import requests
from app.modules.attendance.schemas import (
    FaceEnrollRequest, FaceEnrollResult,
    FaceVerifyRequest, FaceVerifyResult,
    AnomalyDetectRequest, AnomalyDetectResult
)
from app.modules.attendance.utils.face_embedding import FaceEmbeddingExtractor
from app.modules.attendance.utils.liveness_detector import LivenessDetector
from app.core.exceptions import InvalidFileForAiError


class AttendanceAiService:

    @staticmethod
    def _load_embedding_from_url(url: str) -> Optional[List[float]]:
        if not url or not url.startswith(("http://", "https://")):
            return None
        try:
            resp = requests.get(url, timeout=8)
            resp.raise_for_status()
            arr = np.frombuffer(resp.content, dtype=np.uint8)
            img = cv2.imdecode(arr, cv2.IMREAD_COLOR)
            if img is None or img.size == 0:
                return None
            return FaceEmbeddingExtractor.extract_embedding_from_bgr(img)
        except Exception:
            return None

    @staticmethod
    def enroll_face(request: FaceEnrollRequest) -> FaceEnrollResult:
        """
        Đăng ký vector khuôn mặt 512-dim thật từ ảnh chân dung nhân viên bằng OpenCV.
        """
        img = FaceEmbeddingExtractor.decode_base64_image(request.image_base64)
        if img is None or img.size == 0:
            raise InvalidFileForAiError("Ảnh chân dung Base64 không hợp lệ, không thể trích xuất vector khuôn mặt.")
        if not FaceEmbeddingExtractor.detect_largest_face(img)[0]:
            raise InvalidFileForAiError("Không tìm thấy khuôn mặt trong ảnh đăng ký.")

        embedding = FaceEmbeddingExtractor.extract_embedding_from_bgr(img)
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        sharpness = float(cv2.Laplacian(gray, cv2.CV_64F).var())
        quality = round(min(99.0, max(50.0, 60.0 + min(sharpness / 10.0, 39.0))), 2)

        return FaceEnrollResult(
            employee_id=request.employee_id,
            embedding=embedding,
            dimension=len(embedding),
            quality_score=quality,
        )

    @classmethod
    def verify_face(cls, request: FaceVerifyRequest) -> FaceVerifyResult:
        """
        So khớp khuôn mặt 1:1 và Kiểm tra Anti-Spoofing Liveness thật bằng OpenCV.
        """
        # 1. Kiểm tra Liveness & chất lượng ảnh thực tế
        is_live = True
        if request.liveness_check:
            liveness_res = LivenessDetector.check_liveness(request.live_image_base64)
            is_live = liveness_res.get("is_live", False)
            if not is_live:
                return FaceVerifyResult(
                    is_matched=False,
                    match_score=0.0,
                    is_live=False,
                    verification_result="LIVENESS_FAILED",
                    details=f"Phát hiện dấu hiệu không đạt chuẩn người thật: {liveness_res.get('reason')}",
                )

        # 2. Giải mã ảnh live và trích xuất vector thật
        try:
            live_vec = FaceEmbeddingExtractor.extract_embedding(request.live_image_base64)
        except ValueError as e:
            return FaceVerifyResult(
                is_matched=False,
                match_score=0.0,
                is_live=is_live,
                verification_result="LOW_IMAGE_QUALITY",
                details=str(e),
            )

        # 3. Lấy vector khuôn mặt đã đăng ký (enrolled)
        enrolled_vec = request.enrolled_embedding
        if not enrolled_vec and request.enrolled_image_base64:
            try:
                enrolled_vec = FaceEmbeddingExtractor.extract_embedding(request.enrolled_image_base64)
            except ValueError:
                enrolled_vec = None

        if not enrolled_vec and request.enrolled_template_ref:
            enrolled_vec = cls._load_embedding_from_url(request.enrolled_template_ref)

        if not enrolled_vec:
            return FaceVerifyResult(
                is_matched=False,
                match_score=0.0,
                is_live=is_live,
                verification_result="NO_ENROLLMENT",
                details="Không có vector/ảnh khuôn mặt hợp lệ đã đăng ký để đối chiếu 1:1",
            )

        # 4. Tính Cosine Similarity thật giữa 2 vector
        score = FaceEmbeddingExtractor.compute_cosine_similarity(live_vec, enrolled_vec)
        is_matched = score >= request.threshold
        result_code = "SUCCESS" if is_matched else "FACE_MISMATCH"

        return FaceVerifyResult(
            is_matched=is_matched,
            match_score=score,
            is_live=is_live,
            verification_result=result_code,
            details=f"Độ tương đồng Cosine: {score}% (ngưỡng: {request.threshold}%)",
        )

    @staticmethod
    def detect_anomaly(request: AnomalyDetectRequest) -> AnomalyDetectResult:
        """
        Phát hiện GPS Spoofing, nhảy vọt vị trí bất thường hoặc quẹt thẻ ảo.
        """
        risk_factors: List[str] = []
        is_suspicious = False
        confidence = 0.0

        if abs(request.latitude) < 0.001 and abs(request.longitude) < 0.001:
            risk_factors.append("Tọa độ GPS rỗng hoặc bằng 0 (khả năng giả lập vị trí)")
            is_suspicious = True
            confidence = 95.0

        if request.history_points and len(request.history_points) > 0:
            last_point = request.history_points[-1]
            try:
                last_str = last_point.get("occurred_at", "").replace("Z", "+00:00")
                cur_str = request.occurred_at.replace("Z", "+00:00")
                last_time = datetime.fromisoformat(last_str)
                cur_time = datetime.fromisoformat(cur_str)
                diff_seconds = abs((cur_time - last_time).total_seconds())

                last_lat = float(last_point.get("latitude", 0))
                last_lng = float(last_point.get("longitude", 0))

                R = 6371.0
                dlat = math.radians(request.latitude - last_lat)
                dlng = math.radians(request.longitude - last_lng)
                a = (
                    math.sin(dlat / 2) ** 2
                    + math.cos(math.radians(last_lat))
                    * math.cos(math.radians(request.latitude))
                    * math.sin(dlng / 2) ** 2
                )
                c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
                distance_km = R * c

                if diff_seconds > 0:
                    speed_kmh = (distance_km / diff_seconds) * 3600.0
                    if speed_kmh > 120.0:
                        risk_factors.append(f"Tốc độ di chuyển bất thường giữa 2 lần quẹt: {speed_kmh:.1f} km/h")
                        is_suspicious = True
                        confidence = 90.0
            except Exception:
                pass

        return AnomalyDetectResult(
            is_suspicious=is_suspicious,
            confidence_score=confidence,
            risk_factors=risk_factors,
        )
