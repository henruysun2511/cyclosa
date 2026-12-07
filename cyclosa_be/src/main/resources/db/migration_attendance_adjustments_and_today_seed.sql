-- Seed attendance_adjustments and today's (2026-12-06) shift_assignments + attendance_logs
-- Idempotent: safe to re-run

INSERT INTO attendance_adjustments (
    id, created_at, updated_at, company_id, employee_id,
    attendance_request_id, adjusted_check_in, adjusted_check_out, notes
) VALUES
(
    '10000000-0000-0000-0005-000000000001', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    'fefcbf09-a4a5-4232-80e0-769995d38166',
    'a3e7883c-84ab-4f70-8e43-33fdaf81649c',
    '2026-11-12 01:00:00+00', '2026-11-12 10:30:00+00',
    'Đã duyệt điều chỉnh giờ vào do kẹt xe tuyến Nguyễn Trãi'
),
(
    '10000000-0000-0000-0005-000000000002', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    'fefcbf09-a4a5-4232-80e0-769995d38166',
    'b2dca63a-a229-4a74-a5ad-1b7807a83cc5',
    '2026-11-12 01:05:00+00', '2026-11-12 10:30:00+00',
    'Hiệu chỉnh công chuẩn theo đơn giải trình đã phê duyệt'
),
(
    '10000000-0000-0000-0005-000000000003', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    'fefcbf09-a4a5-4232-80e0-769995d38166',
    '37d3a3b0-6a3b-40e2-835e-c06a31b576c8',
    '2026-11-12 01:25:00+00', '2026-11-12 10:30:00+00',
    'Xác nhận giờ vào thực tế 08:25'
),
(
    '10000000-0000-0000-0005-000000000004', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    'fefcbf09-a4a5-4232-80e0-769995d38166',
    '267c899f-272f-4e1b-a3f4-30ed50e13910',
    '2026-11-12 01:25:00+00', '2026-11-12 10:35:00+00',
    'Điều chỉnh giờ công theo phê duyệt quản lý'
)
ON CONFLICT (attendance_request_id) DO NOTHING;

-- Shift assignments for today (2026-12-06)
INSERT INTO shift_assignments (
    id, created_at, updated_at, employee_id, shift_id, work_date
) VALUES
(
    '20000000-0000-0000-0006-000000000001', NOW(), NOW(),
    '610265b3-cb23-4b21-bc4a-260eb30a5aec',
    '00000000-0000-0000-0003-000000000001',
    '2026-12-06'
),
(
    '20000000-0000-0000-0006-000000000002', NOW(), NOW(),
    'a4c933c0-af85-4480-be03-fab00c015340',
    '00000000-0000-0000-0003-000000000001',
    '2026-12-06'
),
(
    '20000000-0000-0000-0006-000000000003', NOW(), NOW(),
    '3d20e3ae-de6d-4202-b35e-8f900e89df97',
    '00000000-0000-0000-0003-000000000001',
    '2026-12-06'
),
(
    '20000000-0000-0000-0006-000000000004', NOW(), NOW(),
    'fefcbf09-a4a5-4232-80e0-769995d38166',
    '00000000-0000-0000-0003-000000000001',
    '2026-12-06'
)
ON CONFLICT (employee_id, work_date) DO NOTHING;

-- Attendance logs for today (2026-12-06)
INSERT INTO attendance_logs (
    id, created_at, updated_at, employee_id, event_type, occurred_at,
    verification_result, shift_assignment_id, transaction_code, device_info, face_match_score
) VALUES
(
    '30000000-0000-0000-0006-000000000001', NOW(), NOW(),
    '610265b3-cb23-4b21-bc4a-260eb30a5aec', 'CHECK_IN', '2026-12-06 01:00:00+00',
    'SUCCESS', '20000000-0000-0000-0006-000000000001', 'SEED_2026_12_06_EMP1_IN',
    'iPhone 15 Pro - FaceID', 98.50
),
(
    '30000000-0000-0000-0006-000000000002', NOW(), NOW(),
    '610265b3-cb23-4b21-bc4a-260eb30a5aec', 'CHECK_OUT', '2026-12-06 10:30:00+00',
    'SUCCESS', '20000000-0000-0000-0006-000000000001', 'SEED_2026_12_06_EMP1_OUT',
    'iPhone 15 Pro - FaceID', 97.80
),
(
    '30000000-0000-0000-0006-000000000003', NOW(), NOW(),
    'a4c933c0-af85-4480-be03-fab00c015340', 'CHECK_IN', '2026-12-06 01:35:00+00',
    'SUCCESS', '20000000-0000-0000-0006-000000000002', 'SEED_2026_12_06_EMP2_IN',
    'Android Pixel 8 - Camera', 94.20
),
(
    '30000000-0000-0000-0006-000000000004', NOW(), NOW(),
    '3d20e3ae-de6d-4202-b35e-8f900e89df97', 'CHECK_IN', '2026-12-06 01:05:00+00',
    'OUT_OF_RANGE', '20000000-0000-0000-0006-000000000003', 'SEED_2026_12_06_EMP3_IN',
    'Samsung S24 - GPS', 95.10
),
(
    '30000000-0000-0000-0006-000000000005', NOW(), NOW(),
    'fefcbf09-a4a5-4232-80e0-769995d38166', 'CHECK_IN', '2026-12-06 01:10:00+00',
    'FACE_MISMATCH', '20000000-0000-0000-0006-000000000004', 'SEED_2026_12_06_EMP4_IN',
    'Web Kiosk - Chrome', 62.40
)
ON CONFLICT (transaction_code) DO NOTHING;
