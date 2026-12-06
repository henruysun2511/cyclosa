from typing import Dict, Any
import cv2
import numpy as np
from app.modules.attendance.utils.face_embedding import FaceEmbeddingExtractor


class LivenessDetector:
    """
    Kiểm tra chất lượng một ảnh khuôn mặt bằng OpenCV:
    1. Giải mã ảnh hợp lệ & kiểm tra độ phân giải tối thiểu.
    2. Kiểm tra độ sáng / phơi sáng (tránh ảnh quá tối hoặc lóa màn hình).
    3. Kiểm tra độ sắc nét (Laplacian Variance).
    4. Phát hiện vùng khuôn mặt trong khung hình (Haar Cascade).
    """

    @staticmethod
    def check_liveness(image_base64: str) -> Dict[str, Any]:
        if not image_base64:
            return {
                "is_live": False,
                "confidence": 0.0,
                "reason": "Thiếu dữ liệu ảnh đầu vào",
            }

        img = FaceEmbeddingExtractor.decode_base64_image(image_base64)
        if img is None or img.size == 0:
            return {
                "is_live": False,
                "confidence": 0.0,
                "reason": "Không thể giải mã ảnh khuôn mặt (định dạng không hợp lệ)",
            }

        h, w = img.shape[:2]
        if min(h, w) < 100:
            return {
                "is_live": False,
                "confidence": 10.0,
                "reason": f"Độ phân giải ảnh quá thấp ({w}x{h}), không đủ điều kiện xác thực",
            }

        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        mean_brightness = float(np.mean(gray))
        if mean_brightness < 25.0 or mean_brightness > 240.0:
            return {
                "is_live": False,
                "confidence": 20.0,
                "reason": f"Ánh sáng không đạt chuẩn (độ sáng trung bình: {mean_brightness:.1f})",
            }

        laplacian_var = float(cv2.Laplacian(gray, cv2.CV_64F).var())
        if laplacian_var < 15.0:
            return {
                "is_live": False,
                "confidence": 25.0,
                "reason": f"Ảnh quá mờ hoặc thiếu chi tiết thật (Laplacian variance: {laplacian_var:.1f})",
            }

        face_found, _ = FaceEmbeddingExtractor.detect_largest_face(img)
        if not face_found:
            return {
                "is_live": False,
                "confidence": 30.0,
                "reason": "Không phát hiện khuôn mặt rõ ràng trong khung hình",
            }

        return {
            "is_live": True,
            "confidence": round(min(99.5, 80.0 + min(laplacian_var / 20.0, 19.5)), 2),
            "reason": f"Ảnh đạt kiểm tra chất lượng (độ nét {laplacian_var:.1f}, độ sáng {mean_brightness:.1f})",
        }
