-- Seed notifications for admin@cyclosa.vn (00000000-0000-0000-0000-000000000001)
-- Idempotent: safe to re-run

INSERT INTO notifications (
    id, created_at, updated_at, user_id, notification_type, title, content, action_url, read_at
) VALUES
(
    '70000000-0000-0000-0001-000000000001', NOW() - INTERVAL '15 minutes', NOW() - INTERVAL '15 minutes',
    '00000000-0000-0000-0000-000000000001', 'WORKFLOW',
    'Yêu cầu phê duyệt Offer mới: OFF-2026-003',
    'Lê Hoàng Long đã trình phê duyệt Thư mời nhận việc mức lương 32.000.000 VNĐ cho ứng viên Nguyễn Thị Hương Giang.',
    '/approvals', NULL
),
(
    '70000000-0000-0000-0001-000000000002', NOW() - INTERVAL '2 hours', NOW() - INTERVAL '2 hours',
    '00000000-0000-0000-0000-000000000001', 'WORKFLOW',
    'Đề xuất tuyển dụng RR-2026-012 đang chờ bạn duyệt',
    'Đề xuất tuyển dụng Senior Java Backend Engineer (Quý 4/2026) đã qua bước thẩm định nhân sự và cần Ban Giám đốc phê duyệt.',
    '/approvals', NULL
),
(
    '70000000-0000-0000-0001-000000000003', NOW() - INTERVAL '5 hours', NOW() - INTERVAL '5 hours',
    '00000000-0000-0000-0000-000000000001', 'PAYROLL',
    'Kỳ tính lương Tháng 11/2026 đã hoàn tất quyết toán',
    'Bảng lương Tháng 11/2026 (14 nhân sự) đã được khóa sổ và phát hành phiếu lương điện tử.',
    '/payroll/periods', NULL
),
(
    '70000000-0000-0000-0001-000000000004', NOW() - INTERVAL '1 day', NOW() - INTERVAL '1 day',
    '00000000-0000-0000-0000-000000000001', 'ATTENDANCE',
    'Cảnh báo bất thường chấm công ngày 06/12/2026',
    'Có 3 bản ghi chấm công cần kiểm tra: 1 thiếu check-out, 1 ngoài vùng Geofence và 1 độ khớp khuôn mặt thấp.',
    '/attendance/exceptions', NULL
),
(
    '70000000-0000-0000-0001-000000000005', NOW() - INTERVAL '2 days', NOW() - INTERVAL '2 days',
    '00000000-0000-0000-0000-000000000001', 'RECRUITMENT',
    'Lịch phỏng vấn sắp tới: Hoàng Trọng Nghĩa',
    'Phỏng vấn Vòng 2 Chuyên môn Kỹ thuật vị trí Senior Java Backend Engineer lúc 09:30 ngày 07/12/2026.',
    '/recruitment/interviews', NOW() - INTERVAL '1 day'
),
(
    '70000000-0000-0000-0001-000000000006', NOW() - INTERVAL '4 days', NOW() - INTERVAL '4 days',
    '00000000-0000-0000-0000-000000000001', 'ANNOUNCEMENT',
    'Thông báo triển khai Kỳ đánh giá hiệu suất Quý 4/2026',
    'Toàn bộ trưởng bộ phận và nhân sự hoàn thành thiết lập mục tiêu KPI và tự đánh giá trước ngày 25/12/2026.',
    '/performance/cycles', NOW() - INTERVAL '3 days'
)
ON CONFLICT (id) DO NOTHING;
