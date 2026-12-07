-- Seed HR & Executive accounts + full role-centric data
-- Idempotent: safe to re-run

-- 1. Users (hr@cyclosa.vn & executive@cyclosa.vn, same password as admin@cyclosa.vn)
INSERT INTO users (
    id, email, username, password_hash, status, deleted, created_at, updated_at
) VALUES
(
    '80000000-0000-0000-0001-000000000001',
    'hr@cyclosa.vn', 'hr_manager',
    '$2a$10$Yalk.UGP0gY5/LJHU7rP6.VDQKXFglVJIqkGWaw0qWH/9xbPBuefO',
    'ACTIVE', false, NOW(), NOW()
),
(
    '80000000-0000-0000-0001-000000000002',
    'executive@cyclosa.vn', 'executive_bod',
    '$2a$10$Yalk.UGP0gY5/LJHU7rP6.VDQKXFglVJIqkGWaw0qWH/9xbPBuefO',
    'ACTIVE', false, NOW(), NOW()
)
ON CONFLICT (email) DO NOTHING;

-- 2. Role Assignments (HR_ADMIN & EXECUTIVE)
INSERT INTO user_role_assignments (
    id, user_id, role_id, company_id, created_at, updated_at
) VALUES
(
    '80000000-0000-0000-0002-000000000001',
    '80000000-0000-0000-0001-000000000001',
    'ae976ad9-56c9-4c3a-bfbb-993e9a69b8c7',
    '00000000-0000-0000-0000-000000000001',
    NOW(), NOW()
),
(
    '80000000-0000-0000-0002-000000000002',
    '80000000-0000-0000-0001-000000000002',
    'f49ea391-dec9-4775-902a-72d509cdf68d',
    '00000000-0000-0000-0000-000000000001',
    NOW(), NOW()
)
ON CONFLICT (user_id, role_id, company_id) DO NOTHING;

-- 3. Employees
INSERT INTO employees (
    id, created_at, updated_at, company_id, user_id, employee_code,
    first_name, last_name, gender, date_of_birth, phone, personal_email,
    address, start_date
) VALUES
(
    '80000000-0000-0000-0003-000000000001', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    '80000000-0000-0000-0001-000000000001',
    'NV-2026-00088', 'Minh Trang', 'Nguyễn', 'FEMALE', '1992-05-14',
    '0901234588', 'trang.nguyen.hr@gmail.com', 'Quận Cầu Giấy, Hà Nội', '2023-03-01'
),
(
    '80000000-0000-0000-0003-000000000002', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    '80000000-0000-0000-0001-000000000002',
    'NV-2026-00089', 'Quốc Bảo', 'Trần', 'MALE', '1986-11-20',
    '0901234589', 'bao.tran.exec@gmail.com', 'Quận Tây Hồ, Hà Nội', '2021-01-15'
)
ON CONFLICT (id) DO NOTHING;

-- 4. Work Assignments
INSERT INTO employee_work_assignments (
    id, created_at, updated_at, employee_id, branch_id, department_id,
    job_title_id, job_level_id, manager_employee_id, effective_from,
    employment_type, change_reason
) VALUES
(
    '80000000-0000-0000-0004-000000000001', NOW(), NOW(),
    '80000000-0000-0000-0003-000000000001',
    'bd3f6817-9f0e-4889-a7d8-76d7e5acceaa',
    'a14abf23-c87f-48f9-bbdb-bbb43b6b04d4',
    '94724fa8-037e-4ee0-9be4-8656c62e9e5c',
    'e0259beb-fd17-4bf3-a69a-7f25b5c1077d',
    '80000000-0000-0000-0003-000000000002',
    '2023-03-01', 'FULL_TIME', 'HIRE'
),
(
    '80000000-0000-0000-0004-000000000002', NOW(), NOW(),
    '80000000-0000-0000-0003-000000000002',
    'bd3f6817-9f0e-4889-a7d8-76d7e5acceaa',
    '05c192c0-1212-4270-81b8-ba2dec5e59a9',
    'bc3ef38f-2c8b-4f0d-911f-d813e9e63328',
    '3ffa16c0-21c9-4f7c-b30a-a2bc5d150e9a',
    NULL,
    '2021-01-15', 'FULL_TIME', 'HIRE'
)
ON CONFLICT (employee_id, effective_from) DO NOTHING;

-- 5. Leave Balances (2026)
INSERT INTO leave_balances (
    id, created_at, updated_at, company_id, employee_id, leave_type_id,
    year, entitled_days, carried_over_days, notes
) VALUES
(
    '80000000-0000-0000-0005-000000000001', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001', '80000000-0000-0000-0003-000000000001',
    '00000000-0000-0000-0003-000000000011', 2026, 14.0, 2.0, 'Phép năm chuẩn HR Admin'
),
(
    '80000000-0000-0000-0005-000000000002', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001', '80000000-0000-0000-0003-000000000002',
    '00000000-0000-0000-0003-000000000011', 2026, 16.0, 3.0, 'Phép năm chuẩn Ban Giám đốc'
)
ON CONFLICT (employee_id, leave_type_id, year) DO NOTHING;

-- 6. Shift Assignments (Today 2026-12-07)
INSERT INTO shift_assignments (
    id, created_at, updated_at, employee_id, shift_id, work_date
) VALUES
(
    '80000000-0000-0000-0006-000000000001', NOW(), NOW(),
    '80000000-0000-0000-0003-000000000001', '00000000-0000-0000-0003-000000000001', '2026-12-07'
),
(
    '80000000-0000-0000-0006-000000000002', NOW(), NOW(),
    '80000000-0000-0000-0003-000000000002', '00000000-0000-0000-0003-000000000001', '2026-12-07'
)
ON CONFLICT (employee_id, work_date) DO NOTHING;

-- 7. Workflow Requests & Steps for HR & Executive Inboxes
INSERT INTO workflow_requests (
    id, created_at, updated_at, definition_id, request_type, reference_id, reference_code,
    title, requested_by_user_id, requester_employee_id, request_amount, submitted_at
) VALUES
(
    '80000000-0000-0000-0007-000000000001', NOW(), NOW(),
    '60000000-0000-0000-0001-000000000001', 'RECRUITMENT_REQUEST',
    '00000000-0000-0000-0006-000000000011', 'RR-2026-019',
    'Đề xuất tuyển dụng 02 Frontend React/Next.js Engineer (Q1/2027)',
    '5b573a5f-52ae-4fb8-a014-5c2e7b593071', 'fefcbf09-a4a5-4232-80e0-769995d38166',
    52000000.00, NOW() - INTERVAL '4 hours'
),
(
    '80000000-0000-0000-0007-000000000002', NOW(), NOW(),
    '00000000-0000-0000-0007-000000000001', 'LEAVE_REQUEST',
    '3d20e3ae-de6d-4202-b35e-8f900e89df97', 'LV-2026-052',
    'Đơn xin nghỉ phép năm 3 ngày (14/12 - 16/12/2026) - QA Engineer',
    '5b573a5f-52ae-4fb8-a014-5c2e7b593071', '3d20e3ae-de6d-4202-b35e-8f900e89df97',
    NULL, NOW() - INTERVAL '3 hours'
),
(
    '80000000-0000-0000-0007-000000000003', NOW(), NOW(),
    '60000000-0000-0000-0001-000000000002', 'OFFER',
    '50000000-0000-0000-0005-000000000003', 'OFF-2026-009',
    'Trình Ban Giám đốc phê duyệt Offer Tech Lead (45.000.000 VNĐ/tháng)',
    '80000000-0000-0000-0001-000000000001', '80000000-0000-0000-0003-000000000001',
    45000000.00, NOW() - INTERVAL '2 hours'
),
(
    '80000000-0000-0000-0007-000000000004', NOW(), NOW(),
    '60000000-0000-0000-0001-000000000003', 'TRANSFER_REQUEST',
    '610265b3-cb23-4b21-bc4a-260eb30a5aec', 'TRF-2026-011',
    'Đề xuất bổ nhiệm & điều chuyển Trưởng nhóm Backend',
    '80000000-0000-0000-0001-000000000001', '80000000-0000-0000-0003-000000000001',
    NULL, NOW() - INTERVAL '1 day'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO workflow_request_steps (
    id, created_at, updated_at, request_id, definition_step_id, step_order, step_name,
    assignee_employee_id, is_current, decision, decided_at, comment
) VALUES
-- HR Inbox items
(
    '80000000-0000-0000-0008-000000000001', NOW(), NOW(),
    '80000000-0000-0000-0007-000000000001', '60000000-0000-0000-0002-000000000001',
    1, 'Trưởng phòng Nhân sự thẩm định định biên',
    '80000000-0000-0000-0003-000000000001', true, NULL, NULL, NULL
),
(
    '80000000-0000-0000-0008-000000000002', NOW(), NOW(),
    '80000000-0000-0000-0007-000000000002', '60000000-0000-0000-0002-000000000001',
    1, 'Nhân sự kiểm tra quỹ phép & duyệt đơn',
    '80000000-0000-0000-0003-000000000001', true, NULL, NULL, NULL
),
-- Executive Inbox items
(
    '80000000-0000-0000-0008-000000000003', NOW(), NOW(),
    '80000000-0000-0000-0007-000000000003', '60000000-0000-0000-0002-000000000003',
    1, 'Giám đốc Điều hành phê duyệt Offer ngân sách cao',
    '80000000-0000-0000-0003-000000000002', true, NULL, NULL, NULL
),
(
    '80000000-0000-0000-0008-000000000004', NOW(), NOW(),
    '80000000-0000-0000-0007-000000000004', '60000000-0000-0000-0002-000000000004',
    1, 'Ban Giám đốc phê duyệt bổ nhiệm nhân sự',
    '80000000-0000-0000-0003-000000000002', true, NULL, NULL, NULL
)
ON CONFLICT (id) DO NOTHING;

-- 8. Performance Review for HR (reviewed by Executive)
INSERT INTO performance_reviews (
    id, created_at, updated_at, cycle_id, employee_id, manager_employee_id,
    status, self_comment, self_submitted_at, manager_comment, manager_submitted_at,
    final_score, final_rating
) VALUES
(
    '80000000-0000-0000-0009-000000000001', NOW(), NOW(),
    '40000000-0000-0000-0002-000000000001',
    '80000000-0000-0000-0003-000000000001',
    '80000000-0000-0000-0003-000000000002',
    'SELF_REVIEWED',
    'Hoàn thành 100% kế hoạch tuyển dụng Quý 4 và chuẩn hóa quy trình số hóa hồ sơ nhân sự.',
    NOW() - INTERVAL '1 day',
    NULL, NULL, NULL, NULL
)
ON CONFLICT (id) DO NOTHING;

-- 9. Reward Decision by Executive for HR
INSERT INTO reward_decisions (
    id, created_at, updated_at, company_id, employee_id, decided_by_employee_id,
    reward_type, title, amount, reason, decision_date
) VALUES
(
    '80000000-0000-0000-0010-000000000001', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    '80000000-0000-0000-0003-000000000001',
    '80000000-0000-0000-0003-000000000002',
    'MONETARY_BONUS',
    'Khen thưởng Chiến dịch Tuyển dụng & Số hóa Hồ sơ Xuất sắc Q4/2026',
    5000000.00,
    'Vượt 120% chỉ tiêu tuyển dụng nhân sự kỹ thuật và hoàn tất số hóa 100% hồ sơ nhân sự.',
    '2026-12-06'
)
ON CONFLICT (id) DO NOTHING;

-- 10. Notifications for HR & Executive
INSERT INTO notifications (
    id, created_at, updated_at, user_id, notification_type, title, content, action_url, read_at
) VALUES
(
    '80000000-0000-0000-0011-000000000001', NOW() - INTERVAL '30 minutes', NOW() - INTERVAL '30 minutes',
    '80000000-0000-0000-0001-000000000001', 'WORKFLOW',
    'Có 2 yêu cầu mới cần HR thẩm định',
    'Đề xuất tuyển dụng RR-2026-019 và đơn nghỉ phép LV-2026-052 đang chờ bạn xử lý.',
    '/approvals', NULL
),
(
    '80000000-0000-0000-0011-000000000002', NOW() - INTERVAL '2 hours', NOW() - INTERVAL '2 hours',
    '80000000-0000-0000-0001-000000000001', 'RECRUITMENT',
    'Ứng viên Hoàng Trọng Nghĩa sắp tới lịch phỏng vấn',
    'Vòng 2 Chuyên môn Kỹ thuật diễn ra lúc 09:30 ngày 07/12/2026.',
    '/recruitment/interviews', NULL
),
(
    '80000000-0000-0000-0011-000000000003', NOW() - INTERVAL '1 day', NOW() - INTERVAL '1 day',
    '80000000-0000-0000-0001-000000000001', 'CONTRACT',
    'Cảnh báo 2 hợp đồng lao động sắp hết hạn trong 30 ngày',
    'Vui lòng kiểm tra danh sách hợp đồng cần gia hạn trong tháng 12/2026.',
    '/contracts', NOW() - INTERVAL '12 hours'
),
(
    '80000000-0000-0000-0011-000000000004', NOW() - INTERVAL '20 minutes', NOW() - INTERVAL '20 minutes',
    '80000000-0000-0000-0001-000000000002', 'WORKFLOW',
    'Hồ sơ Offer OFF-2026-009 chờ Ban Giám đốc phê duyệt',
    'Trưởng phòng Nhân sự Nguyễn Minh Trang đã trình Offer Tech Lead mức lương 45.000.000 VNĐ.',
    '/approvals', NULL
),
(
    '80000000-0000-0000-0011-000000000005', NOW() - INTERVAL '1 hour', NOW() - INTERVAL '1 hour',
    '80000000-0000-0000-0001-000000000002', 'WORKFLOW',
    'Đề xuất điều chuyển & bổ nhiệm TRF-2026-011 chờ duyệt',
    'Đề xuất bổ nhiệm Trưởng nhóm Backend cần Giám đốc Điều hành phê duyệt.',
    '/approvals', NULL
),
(
    '80000000-0000-0000-0011-000000000006', NOW() - INTERVAL '4 hours', NOW() - INTERVAL '4 hours',
    '80000000-0000-0000-0001-000000000002', 'PAYROLL',
    'Báo cáo tổng hợp quỹ lương Quý 4/2026 đã sẵn sàng',
    'Tổng chi phí lương tháng 11/2026 đạt 284.500.000 VNĐ cho 14 nhân sự.',
    '/payroll/periods', NULL
)
ON CONFLICT (id) DO NOTHING;

-- 11. Grant missing Career / Succession / Org-Restructure permissions to HR_ADMIN
INSERT INTO role_permissions (role_id, permission_id, data_scope)
SELECT 'ae976ad9-56c9-4c3a-bfbb-993e9a69b8c7', p.id, 'ALL'
FROM permissions p
WHERE p.code IN (
    'career.view', 'career.manage',
    'succession.view', 'succession.manage',
    'org_restructure.view', 'org_restructure.manage'
)
ON CONFLICT (role_id, permission_id) DO NOTHING;

-- 12. Grant Dashboard & Executive Oversight/Approval permissions to EXECUTIVE
INSERT INTO role_permissions (role_id, permission_id, data_scope)
SELECT 'f49ea391-dec9-4775-902a-72d509cdf68d', p.id, 'ALL'
FROM permissions p
WHERE p.code IN (
    'dashboard.executive.view', 'dashboard.personnel.view', 'dashboard.attendance.view',
    'dashboard.recruitment.view', 'dashboard.performance.view', 'dashboard.workplace.view',
    'dashboard.compliance.view',
    'contract.view', 'recruitment.view', 'reward.view', 'discipline.view',
    'career.view', 'succession.view', 'org_restructure.view', 'org_restructure.approve',
    'payroll.approve', 'workflow.view', 'document.view'
)
ON CONFLICT (role_id, permission_id) DO NOTHING;
