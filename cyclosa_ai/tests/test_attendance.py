import base64
import cv2
import numpy as np
import pytest
from app.core.exceptions import InvalidFileForAiError
from app.modules.attendance.router import (
    enroll_employee_face,
    verify_employee_face,
    detect_attendance_anomaly,
)
from app.modules.attendance.schemas import (
    FaceEnrollRequest,
    FaceVerifyRequest,
    AnomalyDetectRequest,
)
from app.modules.attendance.utils.face_embedding import FaceEmbeddingExtractor


def _make_sample_png_base64(width: int = 240, height: int = 240) -> str:
    img = np.full((height, width, 3), 180, dtype=np.uint8)
    cv2.circle(img, (width // 2, height // 2), 60, (120, 150, 200), -1)
    cv2.circle(img, (width // 2 - 20, height // 2 - 15), 8, (30, 30, 30), -1)
    cv2.circle(img, (width // 2 + 20, height // 2 - 15), 8, (30, 30, 30), -1)
    cv2.ellipse(img, (width // 2, height // 2 + 20), (20, 10), 0, 0, 180, (40, 40, 120), 2)
    ok, buf = cv2.imencode(".png", img)
    assert ok
    return base64.b64encode(buf.tobytes()).decode("utf-8")


def test_face_enroll_rejects_image_without_face():
    blank = np.full((240, 240, 3), 180, dtype=np.uint8)
    _, buffer = cv2.imencode(".png", blank)
    sample_b64 = base64.b64encode(buffer.tobytes()).decode()
    req = FaceEnrollRequest(
        employee_id="emp-uuid-001",
        image_base64=sample_b64,
    )
    with pytest.raises(InvalidFileForAiError):
        enroll_employee_face(req)


def test_face_verify_success():
    sample_b64 = _make_sample_png_base64()
    enrolled_vec = FaceEmbeddingExtractor.extract_embedding(sample_b64)
    req = FaceVerifyRequest(
        employee_id="emp-uuid-001",
        live_image_base64=sample_b64,
        enrolled_embedding=enrolled_vec,
        liveness_check=False,
        threshold=75.0,
    )
    res = verify_employee_face(req)
    assert res.success is True
    assert res.data.is_matched is True
    assert res.data.verification_result == "SUCCESS"
    assert res.data.match_score >= 99.0


def test_face_verify_no_enrollment():
    sample_b64 = _make_sample_png_base64()
    req = FaceVerifyRequest(
        employee_id="emp-uuid-002",
        live_image_base64=sample_b64,
        enrolled_template_ref=None,
        liveness_check=False,
    )
    res = verify_employee_face(req)
    assert res.success is True
    assert res.data.is_matched is False
    assert res.data.verification_result == "NO_ENROLLMENT"


def test_face_verify_liveness_failed():
    # Ảnh đen toàn bộ / quá nhỏ không đạt chuẩn liveness OpenCV
    dark_img = np.zeros((50, 50, 3), dtype=np.uint8)
    _, buf = cv2.imencode(".png", dark_img)
    dark_b64 = base64.b64encode(buf.tobytes()).decode("utf-8")

    req = FaceVerifyRequest(
        employee_id="emp-uuid-003",
        live_image_base64=dark_b64,
        enrolled_template_ref="some_ref",
        liveness_check=True,
    )
    res = verify_employee_face(req)
    assert res.success is True
    assert res.data.is_live is False
    assert res.data.verification_result == "LIVENESS_FAILED"


def test_anomaly_detect_teleportation():
    req = AnomalyDetectRequest(
        employee_id="emp-uuid-004",
        latitude=21.028511,  # Hà Nội
        longitude=105.854444,
        occurred_at="2026-11-15T08:05:00Z",
        history_points=[
            {
                "latitude": 10.823099,  # TP.HCM
                "longitude": 106.629664,
                "occurred_at": "2026-11-15T08:00:00Z",
            }
        ],
    )
    res = detect_attendance_anomaly(req)
    assert res.success is True
    assert res.data.is_suspicious is True
    assert len(res.data.risk_factors) > 0
