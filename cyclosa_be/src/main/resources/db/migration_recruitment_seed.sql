-- Seed data for Recruitment & Talent Attraction (Tuyển dụng & Thu hút)
-- Tables: recruitment_channels, job_postings, interview_rounds, interviews, offers, internal_opportunities
-- Idempotent: safe to re-run

-- 1. Recruitment Channels (Kênh tuyển dụng)
INSERT INTO recruitment_channels (
    id, created_at, updated_at, company_id, channel_code, name, is_active
) VALUES
(
    '50000000-0000-0000-0001-000000000001', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001', 'LINKEDIN', 'LinkedIn Jobs', true
),
(
    '50000000-0000-0000-0001-000000000002', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001', 'TOPCV', 'TopCV Việt Nam', true
),
(
    '50000000-0000-0000-0001-000000000003', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001', 'ITVIEC', 'ITviec', true
),
(
    '50000000-0000-0000-0001-000000000004', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001', 'REFERRAL', 'Giới thiệu nội bộ (Referral)', true
)
ON CONFLICT (company_id, channel_code) DO NOTHING;

-- 2. Job Postings (Tin tuyển dụng trên các kênh)
INSERT INTO job_postings (
    id, created_at, updated_at, job_opening_id, channel_id, status, external_url, posted_at, expires_at
) VALUES
(
    '50000000-0000-0000-0002-000000000001', NOW(), NOW(),
    '00000000-0000-0000-0006-000000000011', '50000000-0000-0000-0001-000000000001',
    'PUBLISHED', 'https://www.linkedin.com/jobs/view/cyclosa-backend-java', NOW() - INTERVAL '10 days', NOW() + INTERVAL '20 days'
),
(
    '50000000-0000-0000-0002-000000000002', NOW(), NOW(),
    '00000000-0000-0000-0006-000000000011', '50000000-0000-0000-0001-000000000003',
    'PUBLISHED', 'https://itviec.com/it-jobs/cyclosa-senior-java', NOW() - INTERVAL '8 days', NOW() + INTERVAL '22 days'
),
(
    '50000000-0000-0000-0002-000000000003', NOW(), NOW(),
    '00000000-0000-0000-0006-000000000011', '50000000-0000-0000-0001-000000000002',
    'DRAFT', NULL, NULL, NULL
)
ON CONFLICT (id) DO NOTHING;

-- 3. Interview Rounds (Các vòng phỏng vấn)
INSERT INTO interview_rounds (
    id, created_at, updated_at, job_opening_id, round_no, name, round_type, description
) VALUES
(
    '50000000-0000-0000-0003-000000000001', NOW(), NOW(),
    '00000000-0000-0000-0006-000000000011', 1, 'Vòng 1: Sàng lọc HR & Văn hóa', 'HR',
    'Đánh giá sự phù hợp văn hóa, động lực nghề nghiệp và mức lương kỳ vọng.'
),
(
    '50000000-0000-0000-0003-000000000002', NOW(), NOW(),
    '00000000-0000-0000-0006-000000000011', 2, 'Vòng 2: Phỏng vấn Chuyên môn Kỹ thuật', 'TECHNICAL',
    'Kiểm tra kiến thức Java/Spring Boot, thiết kế hệ thống và giải quyết bài toán thực tế.'
),
(
    '50000000-0000-0000-0003-000000000003', NOW(), NOW(),
    '00000000-0000-0000-0006-000000000011', 3, 'Vòng 3: Phỏng vấn Ban Giám Đốc', 'FINAL',
    'Trao đổi định hướng phát triển lâu dài và chốt thỏa thuận nhận việc.'
)
ON CONFLICT (id) DO NOTHING;

-- 4. Interviews (Lịch phỏng vấn)
INSERT INTO interviews (
    id, created_at, updated_at, application_id, interview_round_id,
    format, location_or_link, scheduled_start, scheduled_end, status
) VALUES
(
    '50000000-0000-0000-0004-000000000001', NOW(), NOW(),
    '00000000-0000-0000-0006-000000000031', '50000000-0000-0000-0003-000000000002',
    'ONLINE', 'https://meet.google.com/cyc-tech-2026',
    '2026-12-07 09:30:00', '2026-12-07 10:30:00', 'SCHEDULED'
),
(
    '50000000-0000-0000-0004-000000000002', NOW(), NOW(),
    '90163963-23c9-46db-b9e7-86b2d76dd9d3', '50000000-0000-0000-0003-000000000002',
    'OFFLINE', 'Phòng họp Apollo - Tầng 5, Trụ sở chính CYCLOSA',
    '2026-12-03 14:00:00', '2026-12-03 15:00:00', 'COMPLETED'
),
(
    '50000000-0000-0000-0004-000000000003', NOW(), NOW(),
    '4a8421de-2e94-464b-a594-7ba5d4e4fac2', '50000000-0000-0000-0003-000000000001',
    'HYBRID', 'https://meet.google.com/cyc-hr-screen',
    '2026-12-08 10:00:00', '2026-12-08 10:45:00', 'SCHEDULED'
)
ON CONFLICT (id) DO NOTHING;

-- 5. Offers (Thư mời nhận việc)
INSERT INTO offers (
    id, created_at, updated_at, application_id, base_salary, expected_start_date,
    response_deadline, status, requires_executive_approval, approved_at
) VALUES
(
    '50000000-0000-0000-0005-000000000001', NOW(), NOW(),
    '90163963-23c9-46db-b9e7-86b2d76dd9d3', 28000000.00, '2026-12-15',
    '2026-12-10 17:30:00', 'SENT', true, NOW() - INTERVAL '1 day'
),
(
    '50000000-0000-0000-0005-000000000002', NOW(), NOW(),
    '6607fa13-4056-451f-aa2c-68a77020e7ca', 24000000.00, '2026-12-20',
    '2026-12-12 17:30:00', 'ACCEPTED', false, NOW() - INTERVAL '2 days'
),
(
    '50000000-0000-0000-0005-000000000003', NOW(), NOW(),
    '1e4eca55-8a70-45b3-b02a-917e908935e9', 32000000.00, '2027-01-02',
    '2026-12-15 17:30:00', 'PENDING_APPROVAL', true, NULL
)
ON CONFLICT (id) DO NOTHING;

-- 6. Internal Opportunities (Cơ hội nội bộ)
INSERT INTO internal_opportunities (
    id, created_at, updated_at, company_id, job_opening_id, title, type, status,
    start_date, end_date, description
) VALUES
(
    '50000000-0000-0000-0006-000000000001', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001', '00000000-0000-0000-0006-000000000011',
    'Tech Lead Phân hệ Nhân sự & Tiền lương (Luân chuyển nội bộ)', 'OPEN_POSITION', 'OPEN',
    '2026-12-01', '2026-12-31',
    'Cơ hội thăng tiến dành cho Kỹ sư Backend có trên 2 năm kinh nghiệm tại CYCLOSA.'
),
(
    '50000000-0000-0000-0006-000000000002', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001', NULL,
    'Dự án AI Assistant & Chatbot Nội bộ (Taskforce Q1/2027)', 'SHORT_TERM_PROJECT', 'OPEN',
    '2026-12-10', '2027-03-31',
    'Tham gia đội ngũ phát triển trợ lý ảo HR với thời lượng 20% quỹ thời gian trong tuần.'
),
(
    '50000000-0000-0000-0006-000000000003', NOW(), NOW(),
    '00000000-0000-0000-0000-000000000001', NULL,
    'Chuyên viên Phân tích Dữ liệu Nhân sự (People Analytics)', 'OPEN_POSITION', 'CLOSED',
    '2026-10-01', '2026-11-30',
    'Đã hoàn tất tuyển chọn ứng viên nội bộ phù hợp.'
)
ON CONFLICT (id) DO NOTHING;
