-- Seed dữ liệu mẫu cho phân hệ Nghỉ phép (Leave Types, Policies, Balances, Requests)
-- Công ty mặc định: 00000000-0000-0000-0000-000000000001

-- 1. Bổ sung Leave Types chuẩn
INSERT INTO leave_types (
    id, created_at, created_by, company_id, code, name, description,
    leave_group, payer, fixed_days, requires_approval, is_active
) VALUES
(
    '00000000-0000-0000-0003-000000000013', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', 'MARRIAGE', 'Nghỉ kết hôn (hưởng nguyên lương)',
    'Nghỉ việc riêng hưởng nguyên lương khi bản thân kết hôn (3 ngày) theo Điều 115 BLLĐ 2019.',
    'PERSONAL_PAID', 'EMPLOYER', 3.0, true, true
),
(
    '00000000-0000-0000-0003-000000000014', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', 'BEREAVEMENT', 'Nghỉ tang chế (hưởng nguyên lương)',
    'Nghỉ việc riêng hưởng nguyên lương khi cha/mẹ/vợ/chồng/con mất (3 ngày).',
    'PERSONAL_PAID', 'EMPLOYER', 3.0, true, true
),
(
    '00000000-0000-0000-0003-000000000015', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', 'MATERNITY', 'Nghỉ thai sản (chế độ BHXH)',
    'Nghỉ thai sản 6 tháng cho lao động nữ hoặc nghỉ chăm vợ sinh cho lao động nam theo Luật BHXH.',
    'MATERNITY', 'SOCIAL_INSURANCE', 180.0, true, true
),
(
    '00000000-0000-0000-0003-000000000016', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', 'UNPAID', 'Nghỉ việc riêng không hưởng lương',
    'Nghỉ việc riêng không hưởng lương khi có sự thỏa thuận với người sử dụng lao động.',
    'PERSONAL_UNPAID', 'NONE', NULL, true, true
)
ON CONFLICT (company_id, code) DO NOTHING;

-- 2. Chính sách nghỉ phép (Leave Policies)
INSERT INTO leave_policies (
    id, created_at, created_by, company_id, leave_type_id, contract_type,
    annual_entitlement_days, seniority_step_years, seniority_bonus_days,
    max_carryover_days, carryover_deadline_month, effective_from, description
) VALUES
(
    '00000000-0000-0000-0004-000000000001', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0003-000000000011',
    'INDEFINITE', 12.0, 5, 1.0, 5.0, 3, DATE '2026-01-01',
    'Chính sách phép năm cho HĐLĐ không xác định thời hạn: 12 ngày/năm, +1 ngày mỗi 5 năm thâm niên, chuyển tối đa 5 ngày sang Q1 năm sau.'
),
(
    '00000000-0000-0000-0004-000000000002', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0003-000000000011',
    'FIXED_TERM', 12.0, 5, 1.0, 3.0, 3, DATE '2026-01-01',
    'Chính sách phép năm cho HĐLĐ xác định thời hạn: 12 ngày/năm, chuyển tối đa 3 ngày sang Q1 năm sau.'
),
(
    '00000000-0000-0000-0004-000000000003', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0003-000000000011',
    'PROBATION', 12.0, NULL, NULL, 0.0, NULL, DATE '2026-01-01',
    'Nhân sự thử việc được tích lũy 1 ngày phép/tháng sau khi ký HĐ chính thức.'
),
(
    '00000000-0000-0000-0004-000000000004', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0003-000000000012',
    'INDEFINITE', 30.0, NULL, NULL, 0.0, NULL, DATE '2026-01-01',
    'Hưởng chế độ ốm đau tối đa 30 ngày/năm theo quy định BHXH (điều kiện làm việc bình thường).'
),
(
    '00000000-0000-0000-0004-000000000005', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0003-000000000013',
    'INDEFINITE', 3.0, NULL, NULL, 0.0, NULL, DATE '2026-01-01',
    'Nghỉ kết hôn hưởng nguyên lương 3 ngày/lần.'
),
(
    '00000000-0000-0000-0004-000000000006', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0003-000000000011',
    NULL, 12.0, 5, 1.0, 5.0, 3, DATE '2026-01-01',
    'Chính sách phép năm mặc định áp dụng chung cho toàn công ty: 12 ngày/năm, +1 ngày mỗi 5 năm thâm niên.'
),
(
    '00000000-0000-0000-0004-000000000007', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0003-000000000012',
    NULL, 30.0, NULL, NULL, 0.0, NULL, DATE '2026-01-01',
    'Chính sách nghỉ ốm BHXH mặc định áp dụng chung: 30 ngày/năm.'
),
(
    '00000000-0000-0000-0004-000000000008', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0003-000000000013',
    NULL, 3.0, NULL, NULL, 0.0, NULL, DATE '2026-01-01',
    'Chính sách nghỉ kết hôn mặc định áp dụng chung: 3 ngày/lần.'
)
ON CONFLICT (company_id, leave_type_id, contract_type, effective_from) DO NOTHING;

-- 3. Quỹ phép năm 2026 cho nhân sự (Leave Balances)
INSERT INTO leave_balances (
    id, created_at, created_by, company_id, employee_id, leave_type_id, year,
    entitled_days, carried_over_days, notes
)
SELECT
    gen_random_uuid(), NOW(), '00000000-0000-0000-0000-000000000001',
    e.company_id, e.id, '00000000-0000-0000-0003-000000000011', 2026,
    12.0, 2.0, 'Cấp quỹ phép năm 2026 chuẩn'
FROM employees e
WHERE e.company_id = '00000000-0000-0000-0000-000000000001'
  AND e.deleted_at IS NULL
ORDER BY e.employee_code
LIMIT 10
ON CONFLICT (employee_id, leave_type_id, year) DO NOTHING;

INSERT INTO leave_balances (
    id, created_at, created_by, company_id, employee_id, leave_type_id, year,
    entitled_days, carried_over_days, notes
)
SELECT
    gen_random_uuid(), NOW(), '00000000-0000-0000-0000-000000000001',
    e.company_id, e.id, '00000000-0000-0000-0003-000000000012', 2026,
    30.0, 0.0, 'Quỹ nghỉ ốm BHXH năm 2026'
FROM employees e
WHERE e.company_id = '00000000-0000-0000-0000-000000000001'
  AND e.deleted_at IS NULL
ORDER BY e.employee_code
LIMIT 6
ON CONFLICT (employee_id, leave_type_id, year) DO NOTHING;

-- 4. Đơn nghỉ phép mẫu (Leave Requests) tháng 12/2026 cho /leave/requests & /leave/calendar
INSERT INTO leave_requests (
    id, created_at, created_by, company_id, employee_id, leave_type_id,
    start_date, end_date, day_portion, days_count, reason, status,
    requested_by_user_id, submitted_at
) VALUES
(
    '00000000-0000-0000-0005-000000000101', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', 'fefcbf09-a4a5-4232-80e0-769995d38166',
    '00000000-0000-0000-0003-000000000011',
    DATE '2026-12-06', DATE '2026-12-07', 'FULL_DAY', 2.0,
    'Nghỉ phép về quê giải quyết việc gia đình', 'APPROVED',
    '5b573a5f-52ae-4fb8-a014-5c2e7b593071', NOW() - INTERVAL '2 days'
),
(
    '00000000-0000-0000-0005-000000000102', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', '84bacaf2-d24b-45f4-8e43-1c7dc774df26',
    '00000000-0000-0000-0003-000000000012',
    DATE '2026-12-06', DATE '2026-12-06', 'FULL_DAY', 1.0,
    'Nghỉ khám sức khỏe định kỳ', 'APPROVED',
    '00000000-0000-0000-0000-000000000001', NOW() - INTERVAL '1 day'
),
(
    '00000000-0000-0000-0005-000000000103', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', '3d20e3ae-de6d-4202-b35e-8f900e89df97',
    '00000000-0000-0000-0003-000000000011',
    DATE '2026-12-10', DATE '2026-12-11', 'FULL_DAY', 2.0,
    'Đưa gia đình đi du lịch cuối năm', 'PENDING_APPROVAL',
    '00000000-0000-0000-0000-000000000001', NOW()
),
(
    '00000000-0000-0000-0005-000000000104', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', 'a4c933c0-af85-4480-be03-fab00c015340',
    '00000000-0000-0000-0003-000000000013',
    DATE '2026-12-18', DATE '2026-12-20', 'FULL_DAY', 3.0,
    'Nghỉ kết hôn theo chế độ công ty', 'APPROVED',
    '00000000-0000-0000-0000-000000000001', NOW() - INTERVAL '3 days'
),
(
    '00000000-0000-0000-0005-000000000105', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', '610265b3-cb23-4b21-bc4a-260eb30a5aec',
    '00000000-0000-0000-0003-000000000016',
    DATE '2026-12-14', DATE '2026-12-14', 'MORNING', 0.5,
    'Xin nghỉ buổi sáng giải quyết thủ tục hành chính', 'PENDING_APPROVAL',
    '00000000-0000-0000-0000-000000000001', NOW()
)
ON CONFLICT (id) DO NOTHING;
