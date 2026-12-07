-- Seed Onboarding, IT Accounts, Orientation, Probation & Offboarding
-- Idempotent: safe to re-run

-- 1. IT Account Types
INSERT INTO it_account_types (
    id, created_at, updated_at, company_id, name, description
) VALUES
(
    '90000000-0000-0000-0001-000000000001', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    'Google Workspace (@cyclosa.vn)', 'Tài khoản email nội bộ và Google Drive/Meet công ty'
),
(
    '90000000-0000-0000-0001-000000000002', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    'GitHub Enterprise', 'Quyền truy cập kho mã nguồn CYCLOSA Engineering'
),
(
    '90000000-0000-0000-0001-000000000003', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    'Jira & Confluence', 'Hệ thống quản lý Sprint và tài liệu kỹ thuật'
),
(
    '90000000-0000-0000-0001-000000000004', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    'VPN Nội bộ (WireGuard)', 'Kết nối mạng nội bộ khi làm việc từ xa'
)
ON CONFLICT (id) DO NOTHING;

-- 2. Onboarding Checklist Templates & Items
INSERT INTO onboarding_checklist_templates (
    id, created_at, updated_at, company_id, department_id, name, is_active
) VALUES
(
    '90000000-0000-0000-0002-000000000001', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001', 'b4f4a3fb-d9bc-4c2e-b20d-aca343136fe4',
    'Lộ trình Hội nhập Kỹ sư Phần mềm (30 ngày)', true
),
(
    '90000000-0000-0000-0002-000000000002', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001', NULL,
    'Lộ trình Hội nhập Chung Toàn Công ty', true
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO onboarding_template_items (
    id, created_at, updated_at, template_id, sequence_no, task_group, title, description, is_mandatory, it_account_type_id
) VALUES
(
    '90000000-0000-0000-0003-000000000001', NOW(), NOW(),
    '90000000-0000-0000-0002-000000000001', 1, 'DOCUMENTS',
    'Nộp bản sao CCCD, Bằng cấp & Giấy khám sức khỏe', 'Hoàn tất hồ sơ nhân sự trên hệ thống số hóa.', true, NULL
),
(
    '90000000-0000-0000-0003-000000000002', NOW(), NOW(),
    '90000000-0000-0000-0002-000000000001', 2, 'ACCOUNTS',
    'Cấp tài khoản Email Google Workspace', 'Kích hoạt email @cyclosa.vn và nhóm chat nội bộ.', true, '90000000-0000-0000-0001-000000000001'
),
(
    '90000000-0000-0000-0003-000000000003', NOW(), NOW(),
    '90000000-0000-0000-0002-000000000001', 3, 'ACCOUNTS',
    'Cấp quyền GitHub Enterprise & Jira', 'Thêm vào team Engineering trên GitHub và Jira.', true, '90000000-0000-0000-0001-000000000002'
),
(
    '90000000-0000-0000-0003-000000000004', NOW(), NOW(),
    '90000000-0000-0000-0002-000000000001', 4, 'EQUIPMENT',
    'Bàn giao Laptop & Thẻ ra vào văn phòng', 'Nhận thiết bị tại bộ phận IT/Hành chính.', true, NULL
),
(
    '90000000-0000-0000-0003-000000000005', NOW(), NOW(),
    '90000000-0000-0000-0002-000000000001', 5, 'ORIENTATION',
    'Tham gia buổi đào tạo Văn hóa & Nội quy CYCLOSA', 'Tham dự buổi orientation cùng phòng Nhân sự.', true, NULL
)
ON CONFLICT (id) DO NOTHING;

-- 3. Orientation Sessions
INSERT INTO orientation_sessions (
    id, created_at, updated_at, company_id, title, description, start_time, end_time, location, status, trainer_employee_id
) VALUES
(
    '90000000-0000-0000-0004-000000000001', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    'Đào tạo Hội nhập Văn hóa & Quy trình CYCLOSA - Đợt Tháng 12/2026',
    'Giới thiệu văn hóa doanh nghiệp, nội quy lao động, chính sách phúc lợi và bảo mật thông tin.',
    '2026-12-09 09:00:00', '2026-12-09 11:30:00',
    'Phòng họp Olympus - Tầng 4', 'SCHEDULED', '80000000-0000-0000-0003-000000000001'
),
(
    '90000000-0000-0000-0004-000000000002', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    'Đào tạo An toàn Thông tin & Kiến trúc Hệ thống',
    'Hướng dẫn sử dụng GitHub, VPN, quy chuẩn bảo mật dữ liệu nhân sự.',
    '2026-12-02 14:00:00', '2026-12-02 16:00:00',
    'Google Meet Online', 'COMPLETED', '610265b3-cb23-4b21-bc4a-260eb30a5aec'
)
ON CONFLICT (id) DO NOTHING;

-- 4. Onboarding Processes & Tasks
INSERT INTO onboarding_processes (
    id, created_at, updated_at, template_id, employee_id, status, started_at, completed_at, accepted_by_employee_id
) VALUES
(
    '90000000-0000-0000-0005-000000000001', NOW(), NOW(),
    '90000000-0000-0000-0002-000000000001', '3d20e3ae-de6d-4202-b35e-8f900e89df97',
    'IN_PROGRESS', NOW() - INTERVAL '5 days', NULL, NULL
),
(
    '90000000-0000-0000-0005-000000000002', NOW(), NOW(),
    '90000000-0000-0000-0002-000000000001', 'fefcbf09-a4a5-4232-80e0-769995d38166',
    'COMPLETED', NOW() - INTERVAL '25 days', NOW() - INTERVAL '3 days', '80000000-0000-0000-0003-000000000001'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO onboarding_tasks (
    id, created_at, updated_at, process_id, sequence_no, task_group, title, description,
    is_mandatory, status, it_account_type_id, orientation_session_id, completed_at, completed_by_employee_id
) VALUES
(
    '90000000-0000-0000-0006-000000000001', NOW(), NOW(),
    '90000000-0000-0000-0005-000000000001', 1, 'DOCUMENTS',
    'Nộp bản sao CCCD, Bằng cấp & Giấy khám sức khỏe', 'Đã tải lên đầy đủ bản scan trên mục Hồ sơ số hóa.',
    true, 'COMPLETED', NULL, NULL, NOW() - INTERVAL '4 days', '3d20e3ae-de6d-4202-b35e-8f900e89df97'
),
(
    '90000000-0000-0000-0006-000000000002', NOW(), NOW(),
    '90000000-0000-0000-0005-000000000001', 2, 'ACCOUNTS',
    'Cấp tài khoản Email Google Workspace', 'Tạo email doanh nghiệp cho nhân viên mới.',
    true, 'COMPLETED', '90000000-0000-0000-0001-000000000001', NULL, NOW() - INTERVAL '3 days', '80000000-0000-0000-0003-000000000001'
),
(
    '90000000-0000-0000-0006-000000000003', NOW(), NOW(),
    '90000000-0000-0000-0005-000000000001', 3, 'ACCOUNTS',
    'Cấp quyền GitHub Enterprise & Jira', 'Đang chờ IT cấp tài khoản GitHub & Jira.',
    true, 'PENDING', '90000000-0000-0000-0001-000000000002', NULL, NULL, NULL
),
(
    '90000000-0000-0000-0006-000000000004', NOW(), NOW(),
    '90000000-0000-0000-0005-000000000001', 4, 'ORIENTATION',
    'Tham gia buổi đào tạo Văn hóa & Nội quy CYCLOSA', 'Lịch học vào sáng 09/12/2026 tại phòng Olympus.',
    true, 'PENDING', NULL, '90000000-0000-0000-0004-000000000001', NULL, NULL
),
(
    '90000000-0000-0000-0006-000000000005', NOW(), NOW(),
    '90000000-0000-0000-0005-000000000002', 1, 'ACCOUNTS',
    'Cấp tài khoản VPN Nội bộ', 'Đã cấp phát cho nhân sự hội nhập.',
    true, 'PENDING', '90000000-0000-0000-0001-000000000004', NULL, NULL, NULL
)
ON CONFLICT (id) DO NOTHING;

-- 5. IT Account Requests
INSERT INTO it_account_requests (
    id, created_at, updated_at, onboarding_task_id, status, account_identifier, handled_at
) VALUES
(
    '90000000-0000-0000-0007-000000000001', NOW(), NOW(),
    '90000000-0000-0000-0006-000000000002', 'PROVISIONED', 'cuong.le@cyclosa.vn', NOW() - INTERVAL '3 days'
),
(
    '90000000-0000-0000-0007-000000000002', NOW(), NOW(),
    '90000000-0000-0000-0006-000000000003', 'PENDING', NULL, NULL
),
(
    '90000000-0000-0000-0007-000000000003', NOW(), NOW(),
    '90000000-0000-0000-0006-000000000005', 'PENDING', NULL, NULL
)
ON CONFLICT (onboarding_task_id) DO NOTHING;

-- 6. Probation Evaluations
INSERT INTO probation_evaluations (
    id, created_at, updated_at, employee_id, evaluated_by_employee_id,
    evaluation_date, result, status, comment
) VALUES
(
    '90000000-0000-0000-0008-000000000001', NOW(), NOW(),
    '3d20e3ae-de6d-4202-b35e-8f900e89df97', '80000000-0000-0000-0003-000000000001',
    '2026-12-06', 'PASSED', 'PENDING',
    'Nhân sự tiếp thu nhanh quy trình kiểm thử, đề xuất ký hợp đồng chính thức 12 tháng.'
),
(
    '90000000-0000-0000-0008-000000000002', NOW(), NOW(),
    'fefcbf09-a4a5-4232-80e0-769995d38166', '610265b3-cb23-4b21-bc4a-260eb30a5aec',
    '2026-11-28', 'PASSED', 'APPROVED',
    'Hoàn thành tốt các module giao diện được giao trong thời gian thử việc.'
)
ON CONFLICT (id) DO NOTHING;

-- 7. Offboarding Requests & Clearance Items
INSERT INTO offboarding_requests (
    id, created_at, updated_at, employee_id, type, status, notice_date,
    desired_last_working_date, actual_last_working_date, resignation_reason,
    reason_detail, approved_by, approved_at, successor_id, notes
) VALUES
(
    '90000000-0000-0000-0009-000000000001', NOW(), NOW(),
    '2616f20b-bbf8-4b59-9502-eb5ca77ce19c', 'RESIGNATION', 'PROCESSING',
    '2026-11-20', '2026-12-20', '2026-12-20', 'PERSONAL_FAMILY',
    'Chuyển nơi sinh sống cùng gia đình vào TP. Hồ Chí Minh.',
    '80000000-0000-0000-0003-000000000001', NOW() - INTERVAL '10 days',
    '18c6f716-8417-4d31-a04f-a6d86a9bbd11', 'Đang thực hiện bàn giao công việc và thu hồi tài sản.'
),
(
    '90000000-0000-0000-0009-000000000002', NOW(), NOW(),
    '3aceaeb8-893c-4eca-a023-93197e996acb', 'RESIGNATION', 'PENDING',
    '2026-12-05', '2027-01-05', '2027-01-05', 'CAREER_CHANGE',
    'Định hướng chuyển sang lĩnh vực nghiên cứu chuyên sâu.',
    NULL, NULL, NULL, 'Chờ HR và Trưởng bộ phận xác nhận lịch bàn giao.'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO offboarding_clearance_items (
    id, created_at, updated_at, offboarding_request_id, clearance_type, status, cleared_by, cleared_at, notes
) VALUES
(
    '90000000-0000-0000-0010-000000000001', NOW(), NOW(),
    '90000000-0000-0000-0009-000000000001', 'JOB_HANDOVER', 'CLEARED',
    '80000000-0000-0000-0003-000000000001', NOW() - INTERVAL '2 days', 'Đã bàn giao đầy đủ tài liệu dự án cho người kế nhiệm.'
),
(
    '90000000-0000-0000-0010-000000000002', NOW(), NOW(),
    '90000000-0000-0000-0009-000000000001', 'ASSET', 'PENDING',
    NULL, NULL, 'Chờ thu hồi MacBook Pro M3 và thẻ từ ra vào.'
),
(
    '90000000-0000-0000-0010-000000000003', NOW(), NOW(),
    '90000000-0000-0000-0009-000000000001', 'IT_ACCOUNT', 'PENDING',
    NULL, NULL, 'Khóa tài khoản Email & VPN vào 18:00 ngày 20/12/2026.'
),
(
    '90000000-0000-0000-0010-000000000004', NOW(), NOW(),
    '90000000-0000-0000-0009-000000000001', 'FINANCE', 'PENDING',
    NULL, NULL, 'Đối soát tạm ứng và quyết toán lương tháng 12/2026.'
)
ON CONFLICT (id) DO NOTHING;
