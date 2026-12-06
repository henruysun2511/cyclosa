import base64
from typing import List, Optional, Tuple
import cv2
import numpy as np


_FACE_CASCADE = cv2.CascadeClassifier(
    cv2.data.haarcascades + "haarcascade_frontalface_default.xml"
)


class FaceEmbeddingExtractor:
    """
    Trích xuất vector đặc trưng khuôn mặt 512 chiều từ ảnh thực tế bằng OpenCV
    (Phát hiện khuôn mặt Haar Cascade + Đặc trưng hình học/Gradient/Cường độ đa tỷ lệ chuẩn hóa L2)
    và tính toán độ tương đồng Cosine.
    """

    @staticmethod
    def decode_base64_image(image_base64: str) -> Optional[np.ndarray]:
        if not image_base64:
            return None
        payload = image_base64.split(",", 1)[1] if "," in image_base64 else image_base64
        try:
            raw_bytes = base64.b64decode(payload, validate=False)
            arr = np.frombuffer(raw_bytes, dtype=np.uint8)
            img = cv2.imdecode(arr, cv2.IMREAD_COLOR)
            return img
        except Exception:
            return None

    @classmethod
    def detect_largest_face(cls, img: np.ndarray) -> Tuple[bool, np.ndarray]:
        """
        Phát hiện khuôn mặt lớn nhất trong ảnh bằng OpenCV Haar Cascade.
        Trả về (found_face, cropped_face_bgr).
        """
        gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
        gray_eq = cv2.equalizeHist(gray)
        faces = _FACE_CASCADE.detectMultiScale(
            gray_eq,
            scaleFactor=1.1,
            minNeighbors=4,
            minSize=(40, 40),
        )
        if len(faces) > 0:
            x, y, w, h = max(faces, key=lambda rect: rect[2] * rect[3])
            return True, img[y : y + h, x : x + w]

        # Nếu ảnh đã crop sát mặt (như ảnh chân dung thẻ) thì dùng vùng trung tâm
        h_img, w_img = img.shape[:2]
        margin_y, margin_x = int(h_img * 0.1), int(w_img * 0.1)
        center_crop = img[margin_y : max(margin_y + 1, h_img - margin_y), margin_x : max(margin_x + 1, w_img - margin_x)]
        return False, center_crop

    @classmethod
    def extract_embedding_from_bgr(cls, img: np.ndarray) -> List[float]:
        """
        Trích xuất vector đặc trưng 512 chiều chuẩn hóa L2 từ ảnh BGR thật:
        - 16x16 grayscale spatial grid (256 dims)
        - 8x8 local gradient magnitude & orientation histogram (192 dims)
        - 64-bin HSV color/skin-tone distribution (64 dims)
        Tổng = 512 chiều chuẩn hóa L2.
        """
        _, face_roi = cls.detect_largest_face(img)

        gray = cv2.cvtColor(face_roi, cv2.COLOR_BGR2GRAY)
        gray_eq = cv2.equalizeHist(gray)

        # 1. 256 dims: spatial intensity grid 16x16
        grid_16 = cv2.resize(gray_eq, (16, 16), interpolation=cv2.INTER_AREA).astype(np.float32).flatten()
        grid_16 = (grid_16 - grid_16.mean()) / (grid_16.std() + 1e-6)

        # 2. 192 dims: gradient orientation & magnitude (4x4 cells x 12 bins)
        resized_64 = cv2.resize(gray_eq, (64, 64), interpolation=cv2.INTER_AREA).astype(np.float32)
        gx = cv2.Sobel(resized_64, cv2.CV_32F, 1, 0, ksize=3)
        gy = cv2.Sobel(resized_64, cv2.CV_32F, 0, 1, ksize=3)
        mag, angle = cv2.cartToPolar(gx, gy, angleInDegrees=True)
        grad_feats = []
        cell_size = 16
        for cy in range(4):
            for cx in range(4):
                cell_mag = mag[cy * cell_size : (cy + 1) * cell_size, cx * cell_size : (cx + 1) * cell_size]
                cell_ang = angle[cy * cell_size : (cy + 1) * cell_size, cx * cell_size : (cx + 1) * cell_size]
                hist, _ = np.histogram(cell_ang, bins=12, range=(0.0, 360.0), weights=cell_mag)
                grad_feats.append(hist)
        grad_vec = np.concatenate(grad_feats).astype(np.float32)
        grad_vec = grad_vec / (np.linalg.norm(grad_vec) + 1e-6)

        # 3. 64 dims: HSV hue-saturation distribution (8x8)
        hsv = cv2.cvtColor(cv2.resize(face_roi, (64, 64)), cv2.COLOR_BGR2HSV)
        hsv_hist = cv2.calcHist([hsv], [0, 1], None, [8, 8], [0, 180, 0, 256]).flatten().astype(np.float32)
        hsv_hist = hsv_hist / (np.linalg.norm(hsv_hist) + 1e-6)

        raw_vec = np.concatenate([grid_16, grad_vec * 4.0, hsv_hist * 2.0]).astype(np.float32)
        norm = np.linalg.norm(raw_vec)
        if norm > 0:
            raw_vec = raw_vec / norm
        return raw_vec.tolist()

    @classmethod
    def extract_embedding(cls, image_base64: str) -> List[float]:
        """
        Giải mã ảnh Base64 và trích xuất vector 512-dim thật.
        """
        img = cls.decode_base64_image(image_base64)
        if img is None or img.size == 0:
            raise ValueError("Ảnh Base64 không hợp lệ hoặc không thể giải mã bằng OpenCV.")
        return cls.extract_embedding_from_bgr(img)

    @staticmethod
    def compute_cosine_similarity(vec1: List[float], vec2: List[float]) -> float:
        """
        Tính Cosine Similarity giữa 2 vector 512-dim trên thang điểm 0 - 100%.
        """
        if not vec1 or not vec2 or len(vec1) != len(vec2):
            return 0.0

        a = np.array(vec1, dtype=np.float32)
        b = np.array(vec2, dtype=np.float32)

        norm_a = np.linalg.norm(a)
        norm_b = np.linalg.norm(b)

        if norm_a == 0 or norm_b == 0:
            return 0.0

        cosine = float(np.dot(a, b) / (norm_a * norm_b))
        score = max(0.0, min(100.0, ((cosine + 1.0) / 2.0) * 100.0))
        return round(score, 2)
