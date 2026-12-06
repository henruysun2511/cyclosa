import re
from typing import List, Dict, Any, Tuple
from app.modules.assistant.schemas import Citation


class RagKnowledgeBase:
    """
    Cơ sở tri thức RAG nội bộ về Quy chế, Chính sách Nhân sự và Pháp luật Lao động.
    Hỗ trợ tìm kiếm ngữ nghĩa (Semantic search) và trích xuất nguồn tham chiếu (Citations).
    """

    @classmethod
    def search(
        cls,
        query: str,
        top_k: int = 2,
        extra_documents: List[Dict[str, Any]] | None = None,
    ) -> List[Tuple[Dict[str, Any], float]]:
        """
        Tìm kiếm các đoạn tài liệu quy chế phù hợp nhất với câu hỏi người dùng
        (ưu tiên tài liệu tri thức công ty từ DB trước khi rơi về bộ quy chế mặc định).
        """
        query_tokens = set(re.findall(r'\w+', query.lower()))
        results = []
        all_docs = extra_documents or []

        for doc in all_docs:
            score = 0.0
            title = doc.get("title", "")
            section = doc.get("section", "Nội dung chung")
            content = doc.get("content", "")
            keywords = doc.get("keywords") or []
            doc_text = (title + " " + section + " " + content).lower()

            # 1. So khớp từ khóa định danh đặc thù
            for kw in keywords:
                if kw.lower() in query.lower():
                    score += 3.0

            # 2. So khớp từ đơn (Jaccard / Token overlap)
            content_tokens = set(re.findall(r'\w+', doc_text))
            intersection = query_tokens.intersection(content_tokens)
            if query_tokens:
                score += (len(intersection) / len(query_tokens)) * 2.0

            if score > 0.4:
                results.append((
                    {"id": doc.get("id", ""), "title": title, "section": section, "content": content},
                    score,
                ))

        # Sắp xếp điểm giảm dần
        results.sort(key=lambda x: x[1], reverse=True)
        return results[:top_k]

    @classmethod
    def get_citations(
        cls,
        query: str,
        top_k: int = 2,
        extra_documents: List[Dict[str, Any]] | None = None,
    ) -> List[Citation]:
        """Lấy danh sách các Citation chính thức cho câu hỏi"""
        search_hits = cls.search(query, top_k=top_k, extra_documents=extra_documents)
        citations = []
        for doc, _score in search_hits:
            citations.append(Citation(
                document_title=doc["title"],
                section=doc["section"],
                content_snippet=doc["content"]
            ))
        return citations
