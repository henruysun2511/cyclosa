# Rà soát các ô chọn trong hệ thống

## Phạm vi

- Kiểm kê 280 ô `Select`/`select` trong mã nguồn, gồm form, bộ lọc và ba ô chọn HTML gốc.
- Bổ sung trạng thái tải/lỗi cho 117 ô chọn có dữ liệu từ API hoặc được truyền từ màn hình cha.
- Các danh mục cố định có sẵn trong mã nguồn không cần trạng thái tải.

## Thay đổi

- Component dùng chung lấy nhãn từ các lựa chọn ngay cả khi popup đang đóng. Nhãn riêng của form được ưu tiên hơn từ điển enum chung.
- Khi nạp danh mục: hiện “Đang tải...” và khóa ô chọn. Khi lỗi hoặc không có dữ liệu: có thông báo cụ thể.
- Không dùng UUID hoặc mã enum không ánh xạ làm nhãn hiển thị; bản ghi không có tên có nhãn dự phòng rõ ràng.
- Truyền trạng thái truy vấn qua các component nhận danh mục bằng props.
- Sửa các truy vấn yêu cầu 200 bản ghi trong khi backend giới hạn 100.
- Ưu tiên công ty đang thao tác khi chọn công ty mặc định, thay vì tự chọn công ty đầu danh sách.
- Đồng bộ nhãn, schema và giá trị lựa chọn với backend cho các nhóm hợp đồng, nhân tài/kế nhiệm, cấu phần lương, chu kỳ đánh giá, tuyển dụng, khen thưởng/kỷ luật/khiếu nại và nhóm công việc hội nhập.
- Hai ô cấu phần lương dùng giá trị được điều khiển bởi form để cập nhật đúng sau khi reset.
- Ô chọn kỳ đánh giá xử lý trường hợp danh sách kỳ được tải sau khi mở form.

## Kiểm chứng

- `npm run test:select`: 25 kiểm thử thành công, bao gồm kiểm tra nhãn và đối chiếu 14 nhóm enum với mã nguồn backend.
- `npm run build`: thành công, gồm TypeScript và tạo 129 trang tĩnh.
- ESLint của component Select, hook công ty mặc định và các kiểm thử mới: thành công. ESLint toàn bộ các file liên quan còn lỗi có sẵn, chủ yếu `any` và quy tắc React Hooks.
- Kiểm tra trình duyệt trên 29 màn hình và các hộp thoại tạo mới thuộc nhân sự, điều chuyển, tuyển dụng, tài sản, nghỉ phép, phát triển nhân sự, tổ chức và không gian làm việc.
- Kiểm tra riêng các trạng thái API chậm, danh sách rỗng và lỗi API trên form hội nhập.

Việc kiểm tra giao diện tập trung vào tải danh mục, mở danh sách và hiển thị lựa chọn bằng tài khoản quản trị. Không thay thế kiểm thử toàn bộ quy trình lưu/phê duyệt với từng vai trò.
