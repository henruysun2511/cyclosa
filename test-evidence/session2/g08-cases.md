## TC-26-01-01-001 | Đo thời gian tra cứu hồ sơ
COND: Môi trường thử nghiệm, bộ dữ liệu đại diện
STEPS: Chạy k6/JMeter với chức năng tra cứu; ghi kết quả từng request
DATA: Bộ dữ liệu và cấu hình tải được ghi nhận
EXP: Đáp ứng ngưỡng dưới 1.000 ms theo tiêu chí đã phê duyệt; lưu phân phối đo

## TC-26-01-02-001 | Đo thời gian tạo báo cáo
COND: Môi trường thử nghiệm, dữ liệu báo cáo đại diện
STEPS: Đo thời gian từ yêu cầu đến kết quả; xuất log
DATA: Báo cáo đại diện
EXP: Đáp ứng ngưỡng dưới 3.000 ms theo tiêu chí đã phê duyệt

## TC-26-02-01-001 | Kiểm thử 300 người dùng đồng thời
COND: Môi trường cô lập, tài khoản và dữ liệu giả lập
STEPS: Tăng tải theo các mức đến 300; ghi thời gian phản hồi, tỷ lệ lỗi và cấu hình
DATA: Các mức tải đề xuất 10, 50, 100, 150, 200, 250, 300
EXP: Đáp ứng tải 300 người dùng và tiêu chí hiệu năng đã duyệt; không mất dữ liệu

## TC-28-02-01-001 | Kiểm tra xử lý khi dịch vụ phụ trợ gián đoạn
COND: Môi trường cô lập
STEPS: Mô phỏng gián đoạn dịch vụ AI/email; phục hồi và kiểm tra nghiệp vụ
DATA: Dữ liệu giả lập
EXP: Thông báo lỗi phù hợp; không làm hỏng dữ liệu; phục hồi được

## TC-29-01-01-001 | Kiểm tra Chrome, Edge, Firefox, Safari
COND: Có các trình duyệt mục tiêu
STEPS: Chạy luồng đăng nhập, tra cứu và thao tác chính trên từng trình duyệt
DATA: Phiên bản trình duyệt được ghi nhận
EXP: Luồng chính hoạt động và hiển thị đúng trên trình duyệt mục tiêu

## TC-29-02-01-001 | Kiểm tra giao diện máy tính và thiết bị di động
COND: Có thiết bị hoặc trình mô phỏng
STEPS: Kiểm tra màn hình và luồng thao tác chính ở các kích thước
DATA: Kích thước màn hình ghi nhận
EXP: Không che khuất chức năng chính; thao tác được

## TC-29-03-01-001 | Kiểm tra cài đặt và mở ứng dụng PWA
COND: Trình duyệt hỗ trợ PWA; môi trường phù hợp
STEPS: Cài ứng dụng; mở lại; kiểm tra luồng chính
DATA: Thiết bị thử nghiệm
EXP: Ứng dụng cài và mở được theo yêu cầu đã duyệt

## TC-30-01-01-001 | Đối chiếu số lượng bản ghi trước và sau chuyển đổi
COND: Có dữ liệu nguồn và đích thử nghiệm
STEPS: Đếm bản ghi theo nhóm; đối chiếu sai lệch
DATA: Bộ dữ liệu giả lập
EXP: Không có mất mát hoặc trùng lặp ngoài quy tắc chuyển đổi đã duyệt

## TC-30-01-02-001 | Đối soát trường dữ liệu theo mẫu
COND: Có danh sách tổng thể và phương pháp chọn mẫu
STEPS: Chọn mẫu; so sánh từng trường; ghi kết quả trong Data Verification
DATA: Mẫu dữ liệu ẩn danh
EXP: Các trường khớp quy tắc chuyển đổi; sai lệch được ghi nhận và xử lý

## TC-30-02-01-001 | Kiểm tra khóa và liên kết sau chuyển đổi
COND: Có dữ liệu đã chuyển đổi thử nghiệm
STEPS: Đối chiếu khóa duy nhất, khóa ngoại, bản ghi mồ côi
DATA: Dữ liệu giả lập
EXP: Không có bản ghi trùng khóa hoặc liên kết không hợp lệ
