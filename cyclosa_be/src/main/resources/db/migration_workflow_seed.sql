-- Seed data for Workflows & Approvals (/workflows & /approvals)
-- Idempotent: safe to re-run

-- 1. Additional Workflow Definitions
INSERT INTO workflow_definitions (
    id, created_at, updated_at, company_id, name, request_type, description, is_active
) VALUES
(
    '60000000-0000-0000-0001-000000000001', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    'Quy trình Phê duyệt Đề xuất Tuyển dụng (2 Cấp)', 'RECRUITMENT_REQUEST',
    'Áp dụng cho mọi yêu cầu mở vị trí tuyển dụng mới: Trưởng phòng Nhân sự duyệt trước, Ban Giám đốc phê duyệt cuối.', true
),
(
    '60000000-0000-0000-0001-000000000002', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    'Quy trình Phê duyệt Thư mời nhận việc (Offer)', 'OFFER',
    'Kiểm soát ngân sách lương trước khi phát hành thư mời nhận việc chính thức cho ứng viên.', true
),
(
    '60000000-0000-0000-0001-000000000003', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    'Quy trình Điều chuyển Nhân sự Nội bộ', 'TRANSFER_REQUEST',
    'Phê duyệt điều chuyển vị trí hoặc phòng ban qua Trưởng bộ phận tiếp nhận và Nhân sự.', true
)
ON CONFLICT (id) DO NOTHING;

-- 2. Workflow Definition Steps
INSERT INTO workflow_definition_steps (
    id, created_at, updated_at, definition_id, step_order, step_name,
    approver_type, approver_employee_id, condition_type
) VALUES
(
    '60000000-0000-0000-0002-000000000001', NOW(), NOW(),
    '60000000-0000-0000-0001-000000000001', 1, 'Trưởng phòng Nhân sự thẩm định định biên',
    'SPECIFIC_EMPLOYEE', 'a4c933c0-af85-4480-be03-fab00c015340', 'ALWAYS'
),
(
    '60000000-0000-0000-0002-000000000002', NOW(), NOW(),
    '60000000-0000-0000-0001-000000000001', 2, 'Ban Giám đốc phê duyệt ngân sách',
    'SPECIFIC_EMPLOYEE', '00a9fac4-d79f-4bcf-b503-c715a63b2e9b', 'ALWAYS'
),
(
    '60000000-0000-0000-0002-000000000003', NOW(), NOW(),
    '60000000-0000-0000-0001-000000000002', 1, 'Giám đốc Điều hành phê duyệt Offer',
    'SPECIFIC_EMPLOYEE', '00a9fac4-d79f-4bcf-b503-c715a63b2e9b', 'ALWAYS'
),
(
    '60000000-0000-0000-0002-000000000004', NOW(), NOW(),
    '60000000-0000-0000-0001-000000000003', 1, 'Phê duyệt điều chuyển bộ phận',
    'SPECIFIC_EMPLOYEE', '00a9fac4-d79f-4bcf-b503-c715a63b2e9b', 'ALWAYS'
)
ON CONFLICT (id) DO NOTHING;

-- 3. Workflow Requests (Hồ sơ trình duyệt)
INSERT INTO workflow_requests (
    id, created_at, updated_at, definition_id, request_type, reference_id, reference_code,
    title, requested_by_user_id, requester_employee_id, request_amount, submitted_at
) VALUES
(
    '60000000-0000-0000-0003-000000000001', NOW(), NOW(),
    '60000000-0000-0000-0001-000000000001', 'RECRUITMENT_REQUEST',
    '00000000-0000-0000-0006-000000000011', 'RR-2026-012',
    'Đề xuất tuyển dụng Senior Java Backend Engineer (Quý 4/2026)',
    '5b573a5f-52ae-4fb8-a014-5c2e7b593071', 'fefcbf09-a4a5-4232-80e0-769995d38166',
    30000000.00, NOW() - INTERVAL '1 day'
),
(
    '60000000-0000-0000-0003-000000000002', NOW(), NOW(),
    '60000000-0000-0000-0001-000000000002', 'OFFER',
    '50000000-0000-0000-0005-000000000003', 'OFF-2026-003',
    'Phê duyệt Offer mức lương 32.000.000 VNĐ cho ứng viên Nguyễn Thị Hương Giang',
    '5b573a5f-52ae-4fb8-a014-5c2e7b593071', 'fefcbf09-a4a5-4232-80e0-769995d38166',
    32000000.00, NOW() - INTERVAL '6 hours'
),
(
    '60000000-0000-0000-0003-000000000003', NOW(), NOW(),
    '60000000-0000-0000-0001-000000000003', 'TRANSFER_REQUEST',
    '610265b3-cb23-4b21-bc4a-260eb30a5aec', 'TRF-2026-008',
    'Đề xuất điều chuyển vị trí Tech Lead Phân hệ Tiền lương',
    '00000000-0000-0000-0000-000000000001', '00a9fac4-d79f-4bcf-b503-c715a63b2e9b',
    NULL, NOW() - INTERVAL '2 days'
),
(
    '60000000-0000-0000-0003-000000000004', NOW(), NOW(),
    '00000000-0000-0000-0007-000000000001', 'LEAVE_REQUEST',
    '84bacaf2-d24b-45f4-8e43-1c7dc774df26', 'LV-2026-045',
    'Đơn xin nghỉ phép năm 2 ngày (10/12 - 11/12/2026)',
    '5b573a5f-52ae-4fb8-a014-5c2e7b593071', '84bacaf2-d24b-45f4-8e43-1c7dc774df26',
    NULL, NOW() - INTERVAL '5 days'
)
ON CONFLICT (id) DO NOTHING;

-- 4. Workflow Request Steps (Hộp thư chờ duyệt, Đã gửi, Lịch sử)
INSERT INTO workflow_request_steps (
    id, created_at, updated_at, request_id, definition_step_id, step_order, step_name,
    assignee_employee_id, is_current, decision, decided_at, comment
) VALUES
-- Request 1: step 1 approved, step 2 pending on admin (inbox!)
(
    '60000000-0000-0000-0004-000000000001', NOW(), NOW(),
    '60000000-0000-0000-0003-000000000001', '60000000-0000-0000-0002-000000000001',
    1, 'Trưởng phòng Nhân sự thẩm định định biên',
    'a4c933c0-af85-4480-be03-fab00c015340', false, 'APPROVED', NOW() - INTERVAL '18 hours',
    'Đúng kế hoạch định biên nhân sự Quý 4/2026.'
),
(
    '60000000-0000-0000-0004-000000000002', NOW(), NOW(),
    '60000000-0000-0000-0003-000000000001', '60000000-0000-0000-0002-000000000002',
    2, 'Ban Giám đốc phê duyệt ngân sách',
    '00a9fac4-d79f-4bcf-b503-c715a63b2e9b', true, NULL, NULL, NULL
),
-- Request 2: pending on admin (inbox!)
(
    '60000000-0000-0000-0004-000000000003', NOW(), NOW(),
    '60000000-0000-0000-0003-000000000002', '60000000-0000-0000-0002-000000000003',
    1, 'Giám đốc Điều hành phê duyệt Offer',
    '00a9fac4-d79f-4bcf-b503-c715a63b2e9b', true, NULL, NULL, NULL
),
-- Request 3: submitted by admin, pending on admin
(
    '60000000-0000-0000-0004-000000000004', NOW(), NOW(),
    '60000000-0000-0000-0003-000000000003', '60000000-0000-0000-0002-000000000004',
    1, 'Phê duyệt điều chuyển bộ phận',
    '00a9fac4-d79f-4bcf-b503-c715a63b2e9b', true, NULL, NULL, NULL
),
-- Request 4: already approved by admin (history!)
(
    '60000000-0000-0000-0004-000000000005', NOW(), NOW(),
    '60000000-0000-0000-0003-000000000004', '60000000-0000-0000-0002-000000000001',
    1, 'Phê duyệt đơn nghỉ phép',
    '00a9fac4-d79f-4bcf-b503-c715a63b2e9b', false, 'APPROVED', NOW() - INTERVAL '4 days',
    'Đồng ý cho nhân viên nghỉ phép theo quy định.'
)
ON CONFLICT (id) DO NOTHING;
