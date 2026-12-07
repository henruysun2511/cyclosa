-- Seed dữ liệu mẫu bổ sung cho phân hệ Chấm công & Bảng lương
-- Công ty mặc định: 00000000-0000-0000-0000-000000000001

-- ============================================================================
-- 1. CHẤM CÔNG (ATTENDANCE)
-- ============================================================================

-- 1.1 Bổ sung thêm ca làm việc
INSERT INTO shifts (
    id, created_at, created_by, company_id, code, name,
    start_time, end_time, break_minutes, work_credit,
    late_grace_minutes, early_grace_minutes, is_active
) VALUES
(
    '00000000-0000-0000-0003-000000000002', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', 'CA_SANG', 'Ca Sáng (08:00 - 12:00)',
    TIME '08:00:00', TIME '12:00:00', 0, 0.50, 10, 10, true
),
(
    '00000000-0000-0000-0003-000000000003', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', 'CA_CHIEU', 'Ca Chiều (13:30 - 17:30)',
    TIME '13:30:00', TIME '17:30:00', 0, 0.50, 10, 10, true
)
ON CONFLICT (company_id, code) DO NOTHING;

-- 1.2 Phân ca làm việc tháng 12/2026 cho 6 nhân sự đầu
INSERT INTO shift_assignments (id, created_at, created_by, employee_id, work_date, shift_id)
SELECT
    gen_random_uuid(), NOW(), '00000000-0000-0000-0000-000000000001',
    e.id, d::date, '00000000-0000-0000-0003-000000000001'
FROM (
    SELECT id FROM employees
    WHERE company_id = '00000000-0000-0000-0000-000000000001' AND deleted_at IS NULL
    ORDER BY employee_code
    LIMIT 6
) e
CROSS JOIN generate_series(DATE '2026-12-01', DATE '2026-12-11', INTERVAL '1 day') AS d
WHERE EXTRACT(ISODOW FROM d) <= 5
ON CONFLICT (employee_id, work_date) DO NOTHING;

-- 1.3 Kỳ công tháng 12/2026
INSERT INTO timesheet_periods (id, created_at, created_by, company_id, year, month, status)
VALUES (
    '00000000-0000-0000-0003-000000000023', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', 2026, 12, 'OPEN'
)
ON CONFLICT (company_id, year, month) DO NOTHING;

-- 1.4 Snapshots bảng công tổng hợp cho kỳ tháng 10/2026 và 11/2026
INSERT INTO timesheet_snapshots (
    id, created_at, created_by, timesheet_period_id, employee_id,
    actual_work_days, paid_leave_days, unpaid_leave_days,
    social_insurance_leave_days, late_early_minutes, missing_punch_count
)
SELECT
    gen_random_uuid(), NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0003-000000000021', e.id,
    21.5, 1.0, 0.0, 0.0, 15, 0
FROM employees e
WHERE e.company_id = '00000000-0000-0000-0000-000000000001' AND e.deleted_at IS NULL
  AND NOT EXISTS (
      SELECT 1 FROM timesheet_snapshots ts
      WHERE ts.timesheet_period_id = '00000000-0000-0000-0003-000000000021' AND ts.employee_id = e.id
  )
ORDER BY e.employee_code
LIMIT 10;

INSERT INTO timesheet_snapshots (
    id, created_at, created_by, timesheet_period_id, employee_id,
    actual_work_days, paid_leave_days, unpaid_leave_days,
    social_insurance_leave_days, late_early_minutes, missing_punch_count
)
SELECT
    gen_random_uuid(), NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0003-000000000022', e.id,
    20.0, 1.0, 0.0, 0.0, 10, 1
FROM employees e
WHERE e.company_id = '00000000-0000-0000-0000-000000000001' AND e.deleted_at IS NULL
  AND NOT EXISTS (
      SELECT 1 FROM timesheet_snapshots ts
      WHERE ts.timesheet_period_id = '00000000-0000-0000-0003-000000000022' AND ts.employee_id = e.id
  )
ORDER BY e.employee_code
LIMIT 10;

-- ============================================================================
-- 2. BẢNG LƯƠNG (PAYROLL)
-- ============================================================================

-- 2.1 Phiếu chi trả lương (Payroll Payments)
INSERT INTO payroll_payments (
    id, created_at, created_by, payroll_record_id,
    amount, bank_name, account_number, account_holder_name,
    status, paid_at, bank_reference
) VALUES
(
    '00000000-0000-0000-0006-000000000001', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0004-000000000021', 18500000.00,
    'Vietcombank - CN Sở Giao Dịch', '0011004567891', 'LE HOANG LONG',
    'PAID', NOW() - INTERVAL '25 days', 'VCB-20261105-001'
),
(
    '00000000-0000-0000-0006-000000000002', NOW(), '00000000-0000-0000-0000-000000000001',
    'd6fd387f-987e-433f-8a7a-422330de92c9', 17500000.00,
    'Techcombank - Hội sở Hà Nội', '1903456789012', 'NGUYEN VAN AN',
    'PAID', NOW() - INTERVAL '25 days', 'TCB-20261105-002'
),
(
    '00000000-0000-0000-0006-000000000003', NOW(), '00000000-0000-0000-0000-000000000001',
    '5368c35b-82bd-4663-bce0-99df9ac5f074', 19000000.00,
    'Techcombank - Hội sở Hà Nội', '1903456789012', 'NGUYEN VAN AN',
    'PENDING', NULL, NULL
),
(
    '00000000-0000-0000-0006-000000000004', NOW(), '00000000-0000-0000-0000-000000000001',
    '178b658f-ef33-5a4a-ab32-892412739973', 17500000.00,
    'BIDV - CN Cầu Giấy', '2151000123456', 'QA CHAT EMP A',
    'PAID', NOW() - INTERVAL '25 days', 'BIDV-20261105-003'
),
(
    '00000000-0000-0000-0006-000000000005', NOW(), '00000000-0000-0000-0000-000000000001',
    'de68749e-56e6-52f4-9da9-8eedd66fa0ab', 19000000.00,
    'BIDV - CN Cầu Giấy', '2151000123456', 'QA CHAT EMP A',
    'PENDING', NULL, NULL
)
ON CONFLICT DO NOTHING;

-- 2.2 Đơn tạm ứng lương (Salary Advances)
INSERT INTO salary_advances (
    id, created_at, created_by, company_id, employee_id,
    amount, reason, requested_at, status, disbursed_at, recovery_payroll_period_id
) VALUES
(
    '00000000-0000-0000-0006-000000000101', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', '00a9fac4-d79f-4bcf-b503-c715a63b2e9b',
    5000000.00, 'Tạm ứng chi phí khám chữa bệnh cho người thân',
    NOW() - INTERVAL '10 days', 'DISBURSED', NOW() - INTERVAL '8 days',
    '292ffde1-2df4-5df8-8fdb-3f7e30aef19f'
),
(
    '00000000-0000-0000-0006-000000000102', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', 'fefcbf09-a4a5-4232-80e0-769995d38166',
    3000000.00, 'Tạm ứng đi công tác khách hàng tại Đà Nẵng',
    NOW() - INTERVAL '4 days', 'APPROVED', NULL,
    '292ffde1-2df4-5df8-8fdb-3f7e30aef19f'
),
(
    '00000000-0000-0000-0006-000000000103', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', '84bacaf2-d24b-45f4-8e43-1c7dc774df26',
    4000000.00, 'Tạm ứng mua sắm trang thiết bị làm việc tại nhà',
    NOW() - INTERVAL '1 day', 'PENDING_APPROVAL', NULL,
    NULL
),
(
    '00000000-0000-0000-0006-000000000104', NOW(), '00000000-0000-0000-0000-000000000001',
    '00000000-0000-0000-0000-000000000001', '3d20e3ae-de6d-4202-b35e-8f900e89df97',
    10000000.00, 'Tạm ứng vượt hạn mức quy định tháng',
    NOW() - INTERVAL '15 days', 'REJECTED', NULL,
    NULL
)
ON CONFLICT DO NOTHING;
