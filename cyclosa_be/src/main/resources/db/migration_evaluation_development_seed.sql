-- Seed data for Evaluation & Development (Đánh giá & Phát triển)
-- Tables: kpis, performance_cycles, performance_reviews, performance_goals,
--         reward_decisions, discipline_cases, complaints
-- Idempotent: safe to re-run

-- 1. KPIs (Danh mục chỉ số KPI)
INSERT INTO kpis (
    id, created_at, updated_at, company_id, department_id, name, unit, measurement_method, is_active
) VALUES
(
    '40000000-0000-0000-0001-000000000001', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001', '27b33695-69e3-42b1-81b7-2d58977840f2',
    'Tỷ lệ hoàn thành Sprint đúng hạn', '%', 'Số story point hoàn thành đúng hạn / Tổng story point cam kết trong quý', true
),
(
    '40000000-0000-0000-0001-000000000002', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001', 'b4f4a3fb-d9bc-4c2e-b20d-aca343136fe4',
    'Độ ổn định hệ thống & API SLA', '%', 'Thời gian Uptime thực tế trên môi trường Production theo giám sát APM', true
),
(
    '40000000-0000-0000-0001-000000000003', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001', 'efc5a655-f93e-45e0-884b-d3e8953b16f5',
    'Tỷ lệ lỗi lọt Production (Defect Escape Rate)', '%', 'Số lỗi phát sinh trên Production / Tổng số lỗi phát hiện trong kỳ', true
),
(
    '40000000-0000-0000-0001-000000000004', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001', 'a14abf23-c87f-48f9-bbdb-bbb43b6b04d4',
    'Thời gian lấp đầy vị trí tuyển dụng (Time-to-Fill)', 'Ngày', 'Số ngày trung bình từ khi duyệt yêu cầu tuyển dụng đến khi ứng viên nhận offer', true
),
(
    '40000000-0000-0000-0001-000000000005', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001', '8106c13f-0b00-43be-bf78-6bbce1dd79e6',
    'Độ chính xác quyết toán bảng lương đúng hạn', '%', 'Tỷ lệ kỳ lương hoàn tất đối soát không sai sót trước ngày chi trả', true
),
(
    '40000000-0000-0000-0001-000000000006', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001', NULL,
    'Chỉ số tuân thủ kỷ luật & chuyên cần', '%', 'Tỷ lệ ngày công đúng giờ và hoàn thành đầy đủ đào tạo nội bộ bắt buộc', true
)
ON CONFLICT (id) DO NOTHING;

-- 2. Performance Cycles (Kỳ đánh giá hiệu suất)
INSERT INTO performance_cycles (
    id, created_at, updated_at, company_id, name, cycle_type, start_date, end_date, status
) VALUES
(
    '40000000-0000-0000-0002-000000000001', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    'Kỳ Đánh Giá Hiệu Suất Quý 4/2026', 'QUARTERLY', '2026-10-01', '2026-12-31', 'ACTIVE'
),
(
    '40000000-0000-0000-0002-000000000002', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    'Kỳ Đánh Giá Hiệu Suất Năm 2026', 'ANNUAL', '2026-01-01', '2026-12-31', 'DRAFT'
)
ON CONFLICT (id) DO NOTHING;

-- 3. Performance Reviews (Phiếu đánh giá nhân sự)
INSERT INTO performance_reviews (
    id, created_at, updated_at, cycle_id, employee_id, manager_employee_id,
    status, self_comment, self_submitted_at, manager_comment, manager_submitted_at,
    final_score, final_rating, finalized_at
) VALUES
(
    '40000000-0000-0000-0003-000000000001', NOW(), NOW(),
    '40000000-0000-0000-0002-000000000001',
    '610265b3-cb23-4b21-bc4a-260eb30a5aec', '00a9fac4-d79f-4bcf-b503-c715a63b2e9b',
    'SELF_REVIEWED',
    'Hoàn thành toàn bộ các mục tiêu kỹ thuật và tối ưu hiệu năng API chấm công trong Quý 4/2026.',
    NOW() - INTERVAL '2 days',
    NULL, NULL, NULL, NULL, NULL
),
(
    '40000000-0000-0000-0003-000000000002', NOW(), NOW(),
    '40000000-0000-0000-0002-000000000001',
    'a4c933c0-af85-4480-be03-fab00c015340', '00a9fac4-d79f-4bcf-b503-c715a63b2e9b',
    'MANAGER_REVIEWED',
    'Đã hoàn thành 95% kế hoạch tuyển dụng và đào tạo hội nhập nhân sự mới.',
    NOW() - INTERVAL '5 days',
    'Nhân sự chủ động phối hợp tốt với các trưởng bộ phận, chất lượng ứng viên đạt yêu cầu.',
    NOW() - INTERVAL '1 day',
    89.50, 'GOOD', NULL
),
(
    '40000000-0000-0000-0003-000000000003', NOW(), NOW(),
    '40000000-0000-0000-0002-000000000001',
    '3d20e3ae-de6d-4202-b35e-8f900e89df97', '00a9fac4-d79f-4bcf-b503-c715a63b2e9b',
    'DRAFT',
    NULL, NULL, NULL, NULL, NULL, NULL, NULL
),
(
    '40000000-0000-0000-0003-000000000004', NOW(), NOW(),
    '40000000-0000-0000-0002-000000000001',
    '84bacaf2-d24b-45f4-8e43-1c7dc774df26', '00a9fac4-d79f-4bcf-b503-c715a63b2e9b',
    'FINALIZED',
    'Đảm bảo quyết toán lương và kiểm soát ngân sách chính xác 100% trong quý IV.',
    NOW() - INTERVAL '7 days',
    'Hoàn thành xuất sắc công tác chốt công, tính lương và giải trình kiểm toán.',
    NOW() - INTERVAL '4 days',
    94.00, 'EXCELLENT', NOW() - INTERVAL '2 days'
),
(
    '40000000-0000-0000-0003-000000000005', NOW(), NOW(),
    '40000000-0000-0000-0002-000000000001',
    'fefcbf09-a4a5-4232-80e0-769995d38166', '00a9fac4-d79f-4bcf-b503-c715a63b2e9b',
    'SELF_REVIEWED',
    'Triển khai thành công giao diện mới cho phân hệ Chấm công & Tiền lương.',
    NOW() - INTERVAL '1 day',
    NULL, NULL, NULL, NULL, NULL
)
ON CONFLICT (id) DO NOTHING;

-- 4. Performance Goals (Mục tiêu đánh giá trong phiếu)
INSERT INTO performance_goals (
    id, created_at, updated_at, review_id, kpi_id, name, target_value, weight, status,
    self_score, self_comment, manager_score, manager_comment
) VALUES
-- Goals for existing Q3 finalized review (00000000-0000-0000-0005-000000000011)
(
    '40000000-0000-0000-0004-000000000001', NOW(), NOW(),
    '00000000-0000-0000-0005-000000000011', '40000000-0000-0000-0001-000000000001',
    'Hoàn thành đúng hạn các Sprint phát triển phân hệ Nhân sự', 100.00, 50.00, 'COMPLETED',
    92.00, 'Hoàn thành 6/6 sprint đúng tiến độ cam kết.', 90.00, 'Đảm bảo chất lượng và tiến độ rất tốt.'
),
(
    '40000000-0000-0000-0004-000000000002', NOW(), NOW(),
    '00000000-0000-0000-0005-000000000011', '40000000-0000-0000-0001-000000000002',
    'Duy trì độ ổn định dịch vụ Backend SLA >= 99.5%', 99.50, 50.00, 'COMPLETED',
    95.00, 'Uptime thực tế đạt 99.8%.', 94.00, 'Vận hành ổn định, xử lý sự cố kịp thời.'
),
-- Goals for Q4 SELF_REVIEWED review (40000000-0000-0000-0003-000000000001)
(
    '40000000-0000-0000-0004-000000000003', NOW(), NOW(),
    '40000000-0000-0000-0003-000000000001', '40000000-0000-0000-0001-000000000002',
    'Đảm bảo độ ổn định hệ thống Backend & API SLA', 99.50, 40.00, 'IN_PROGRESS',
    92.00, 'Hệ thống vận hành ổn định 99.7%, tối ưu truy vấn giảm 35% độ trễ API.', NULL, NULL
),
(
    '40000000-0000-0000-0004-000000000004', NOW(), NOW(),
    '40000000-0000-0000-0003-000000000001', '40000000-0000-0000-0001-000000000001',
    'Hoàn thành các Sprint phân hệ Chấm công & Tiền lương', 100.00, 35.00, 'IN_PROGRESS',
    88.00, 'Hoàn thành đúng kế hoạch và viết đầy đủ unit test.', NULL, NULL
),
(
    '40000000-0000-0000-0004-000000000005', NOW(), NOW(),
    '40000000-0000-0000-0003-000000000001', '40000000-0000-0000-0001-000000000006',
    'Tuân thủ kỷ luật & tham gia đào tạo nội bộ', 100.00, 25.00, 'COMPLETED',
    95.00, 'Đi làm đầy đủ, chia sẻ 2 buổi tech talk nội bộ.', NULL, NULL
),
-- Goals for Q4 MANAGER_REVIEWED review (40000000-0000-0000-0003-000000000002)
(
    '40000000-0000-0000-0004-000000000006', NOW(), NOW(),
    '40000000-0000-0000-0003-000000000002', '40000000-0000-0000-0001-000000000004',
    'Rút ngắn thời gian tuyển dụng vị trí kỹ thuật dưới 25 ngày', 25.00, 60.00, 'COMPLETED',
    90.00, 'Trung bình đạt 22 ngày/vị trí.', 89.00, 'Đạt mục tiêu đề ra.'
),
(
    '40000000-0000-0000-0004-000000000007', NOW(), NOW(),
    '40000000-0000-0000-0003-000000000002', '40000000-0000-0000-0001-000000000006',
    'Tỷ lệ hoàn tất onboarding nhân sự mới đạt 100%', 100.00, 40.00, 'COMPLETED',
    92.00, '100% nhân sự mới hoàn thành lộ trình hội nhập.', 90.00, 'Theo sát tốt quy trình hội nhập.'
),
-- Goals for Q4 DRAFT review (40000000-0000-0000-0003-000000000003)
(
    '40000000-0000-0000-0004-000000000008', NOW(), NOW(),
    '40000000-0000-0000-0003-000000000003', '40000000-0000-0000-0001-000000000003',
    'Kiểm soát tỷ lệ lỗi lọt Production dưới 2%', 2.00, 100.00, 'IN_PROGRESS',
    NULL, NULL, NULL, NULL
),
-- Goals for Q4 FINALIZED review (40000000-0000-0000-0003-000000000004)
(
    '40000000-0000-0000-0004-000000000009', NOW(), NOW(),
    '40000000-0000-0000-0003-000000000004', '40000000-0000-0000-0001-000000000005',
    'Đảm bảo độ chính xác quyết toán lương 100%', 100.00, 100.00, 'COMPLETED',
    96.00, 'Quyết toán 3 kỳ lương liên tiếp không có sai lệch.', 94.00, 'Chính xác, đúng hạn.'
)
ON CONFLICT (id) DO NOTHING;

-- 5. Reward Decisions (Khen thưởng nhân viên)
INSERT INTO reward_decisions (
    id, created_at, updated_at, company_id, employee_id, decided_by_employee_id,
    reward_type, title, amount, reason, decision_date
) VALUES
(
    '40000000-0000-0000-0005-000000000001', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    '610265b3-cb23-4b21-bc4a-260eb30a5aec', '00a9fac4-d79f-4bcf-b503-c715a63b2e9b',
    'MONETARY_BONUS', 'Thưởng nóng hoàn thành vượt tiến độ Dự án Chuyển đổi số Q4',
    3000000.00, 'Hoàn thành sớm 2 tuần toàn bộ API Chấm công & Tiền lương với độ ổn định cao.', '2026-12-01'
),
(
    '40000000-0000-0000-0005-000000000002', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    '84bacaf2-d24b-45f4-8e43-1c7dc774df26', '00a9fac4-d79f-4bcf-b503-c715a63b2e9b',
    'CERTIFICATE', 'Giấy khen Cá nhân Tiêu biểu Khối Tài chính - Kế toán 2026',
    0.00, 'Đạt đánh giá hiệu suất EXCELLENT (94 điểm) trong kỳ đánh giá Quý 4/2026.', '2026-12-03'
),
(
    '40000000-0000-0000-0005-000000000003', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    'a4c933c0-af85-4480-be03-fab00c015340', '00a9fac4-d79f-4bcf-b503-c715a63b2e9b',
    'PROMOTION_PROPOSAL', 'Đề xuất thăng cấp Chuyên viên Tuyển dụng Cao cấp',
    2000000.00, 'Đáp ứng xuất sắc KPI Time-to-Fill và dẫn dắt thành công chương trình Onboarding.', '2026-12-05'
)
ON CONFLICT (id) DO NOTHING;

-- 6. Discipline Cases (Kỷ luật lao động)
INSERT INTO discipline_cases (
    id, created_at, updated_at, company_id, employee_id, decided_by_employee_id,
    violation_category, violation_date, violation_description, discipline_form,
    status, meeting_date, meeting_note, rule_basis, reason, decided_at
) VALUES
(
    '40000000-0000-0000-0006-000000000001', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    '3d20e3ae-de6d-4202-b35e-8f900e89df97', '00a9fac4-d79f-4bcf-b503-c715a63b2e9b',
    'GENERAL', '2026-11-18',
    'Đi làm muộn quá 30 phút không xin phép 4 lần trong tháng 11/2026.',
    'KHIEN_TRACH', 'DECIDED', '2026-11-25',
    'Nhân viên đã nhận lỗi và cam kết khắc phục giờ giấc làm việc.',
    'Điều 12 Nội quy lao động Công ty CYCLOSA',
    'Vi phạm thời giờ làm việc nhiều lần trong tháng.', '2026-11-26'
),
(
    '40000000-0000-0000-0006-000000000002', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    '2616f20b-bbf8-4b59-9502-eb5ca77ce19c', NULL,
    'GENERAL', '2026-12-02',
    'Tự ý nghỉ việc không báo cáo trưởng bộ phận trong ngày làm việc 02/12/2026.',
    'KEO_DAI_NANG_LUONG', 'DRAFT', '2026-12-08',
    NULL, 'Điều 15 Nội quy lao động Công ty CYCLOSA',
    'Đang tổng hợp biên bản xác minh từ bộ phận nhân sự.', NULL
)
ON CONFLICT (id) DO NOTHING;

-- 7. Complaints (Khiếu nại & Phản ánh)
INSERT INTO complaints (
    id, created_at, updated_at, company_id, complainant_employee_id, handler_employee_id,
    category, subject, content, status, submitted_at, resolution, resolved_at
) VALUES
(
    '40000000-0000-0000-0007-000000000001', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    'fefcbf09-a4a5-4232-80e0-769995d38166', 'a4c933c0-af85-4480-be03-fab00c015340',
    'COMPENSATION',
    'Đề nghị rà soát lại phụ cấp làm thêm giờ ngày cuối tuần tháng 11/2026',
    'Tôi có thực hiện trực triển khai hệ thống 4 giờ vào ngày 22/11 nhưng chưa thấy cộng hệ số OT cuối tuần trong phiếu lương tạm tính.',
    'INVESTIGATING', NOW() - INTERVAL '2 days', NULL, NULL
),
(
    '40000000-0000-0000-0007-000000000002', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    '18c6f716-8417-4d31-a04f-a6d86a9bbd11', '00a9fac4-d79f-4bcf-b503-c715a63b2e9b',
    'POLICY',
    'Góp ý điều chỉnh khung giờ ăn trưa và mở rộng khu vực nghỉ trưa tầng 3',
    'Đề xuất kéo dài thời gian nghỉ trưa thêm 15 phút hoặc bố trí thêm vách ngăn yên tĩnh tại khu vực lounge tầng 3.',
    'RESOLVED', NOW() - INTERVAL '10 days',
    'Ban Quản lý Văn phòng đã bổ sung 4 ghế nghỉ và vách cách âm tại khu vực tầng 3 từ ngày 01/12/2026.',
    NOW() - INTERVAL '3 days'
),
(
    '40000000-0000-0000-0007-000000000003', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001',
    '3aceaeb8-893c-4eca-a023-93197e996acb', NULL,
    'WORKPLACE_CONFLICT',
    'Phản ánh về việc phân chia lịch trực hỗ trợ khách hàng chưa đồng đều',
    'Trong 2 tuần gần đây lịch trực ca tối đang tập trung nhiều vào nhóm 2, đề nghị trưởng nhóm điều phối luân phiên công bằng hơn.',
    'OPEN', NOW() - INTERVAL '1 day', NULL, NULL
)
ON CONFLICT (id) DO NOTHING;

-- 8. Internal Talent Pool Entries (Kho nhân tài nội bộ)
INSERT INTO internal_talent_pool_entries (
    id, created_at, updated_at, company_id, employee_id, tag, reason
) VALUES
(
    '40000000-0000-0000-0008-000000000001', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001', '610265b3-cb23-4b21-bc4a-260eb30a5aec',
    'TECH_EXPERT', 'Chuyên gia kiến trúc hệ thống Backend, dẫn dắt thành công phân hệ Chấm công & Tiền lương.'
),
(
    '40000000-0000-0000-0008-000000000002', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001', '84bacaf2-d24b-45f4-8e43-1c7dc774df26',
    'KEY_TALENT', 'Đạt hiệu suất EXCELLENT 2 quý liên tiếp, nòng cốt bộ phận Tài chính - Kế toán.'
),
(
    '40000000-0000-0000-0008-000000000003', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001', 'a4c933c0-af85-4480-be03-fab00c015340',
    'LEADERSHIP_POTENTIAL', 'Có tố chất quản lý đội nhóm, điều phối tốt quy trình tuyển dụng & hội nhập.'
),
(
    '40000000-0000-0000-0008-000000000004', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001', 'fefcbf09-a4a5-4232-80e0-769995d38166',
    'HIPO', 'Nhân sự tiềm năng cao, tiếp thu nhanh và có nhiều sáng kiến cải tiến UI/UX.'
)
ON CONFLICT (id) DO NOTHING;
