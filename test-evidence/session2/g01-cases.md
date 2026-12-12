## TC-01-01-01-001 | Đăng nhập hợp lệ
COND: 1. Trình duyệt đang mở màn hình "Đăng nhập".
 2. Có tài khoản HR đang hoạt động và tài khoản Nhân viên đang hoạt động.
STEPS: 1. Nhập email/tên đăng nhập và mật khẩu của tài khoản HR, bấm nút "Đăng nhập".
 2. Quan sát màn hình điều hướng sau đăng nhập.
 3. Đăng xuất và thực hiện đăng nhập lại với tài khoản Nhân viên.
DATA: - Tài khoản HR: Tên đăng nhập = "hr@cyclosa.com", Mật khẩu = "Password@123"
 - Tài khoản Nhân viên: Tên đăng nhập = "emp@cyclosa.com", Mật khẩu = "Password@123"
EXP: 1. Đăng nhập thành công, nhận phiên truy cập hợp lệ.
 2. Tài khoản HR vào đúng trang quản trị; tài khoản Nhân viên vào đúng trang dành cho nhân viên.
 3. Tên và vai trò hiển thị đúng trên thanh người dùng.

## TC-01-01-01-003 | Đăng nhập bỏ trống hoặc sai thông tin
COND: 1. Đang ở màn hình "Đăng nhập".
 2. Có một tài khoản đang ở trạng thái "Bị khóa".
STEPS: 1. Để trống cả Tên đăng nhập và Mật khẩu rồi bấm "Đăng nhập".
 2. Nhập đúng email nhưng nhập sai mật khẩu rồi bấm "Đăng nhập".
 3. Nhập tài khoản đang bị khóa rồi bấm "Đăng nhập".
DATA: - Lần 1: Tên đăng nhập = "", Mật khẩu = ""
 - Lần 2: Tên đăng nhập = "hr@cyclosa.com", Mật khẩu = "SaiMatKhau"
 - Lần 3: Tên đăng nhập = "locked@cyclosa.com", Mật khẩu = "Password@123"
EXP: 1. Lần 1: Không gửi yêu cầu, báo lỗi bắt buộc nhập dưới các ô trống.
 2. Lần 2: Thông báo sai tên đăng nhập hoặc mật khẩu.
 3. Lần 3: Thông báo tài khoản đang bị khóa, không cho vào hệ thống.

## TC-01-01-02-001 | Kích hoạt tài khoản bằng thông tin kích hoạt hợp lệ
COND: 1. Có tài khoản thử nghiệm ở trạng thái PENDING_ACTIVATION.
2. Email kích hoạt có token còn hiệu lực (48 giờ).
STEPS: 1. Mở liên kết kích hoạt nhận qua email.
2. Nhập mật khẩu mới hợp lệ và xác nhận nếu giao diện yêu cầu.
3. Thực hiện kích hoạt.
4. Kiểm tra trạng thái tài khoản và phiên truy cập.
DATA: - Email: tài khoản thử nghiệm nhận mail.
- Token: lấy từ email kích hoạt còn hạn.
- Mật khẩu mới: Test@2026a.
EXP: 1. Tài khoản chuyển sang ACTIVE và mật khẩu mới được lưu.
2. API trả phiên truy cập hợp lệ; token kích hoạt đã dùng bị xóa.
3. Đăng nhập bằng mật khẩu mới thành công.

## TC-01-01-02-002 | Từ chối kích hoạt bằng thông tin hết hạn hoặc đã sử dụng
COND: 1. Có token kích hoạt hết hạn và token đã dùng từ dữ liệu thử nghiệm.
2. Tài khoản liên quan tồn tại.
STEPS: 1. Mở liên kết có token hết hạn; gửi yêu cầu kích hoạt với mật khẩu hợp lệ.
2. Lặp lại với token đã sử dụng.
3. Kiểm tra trạng thái và thử đăng nhập với mật khẩu vừa nhập nếu phù hợp.
DATA: - Token A: hết hạn hoặc đã bị xóa khỏi Redis.
- Token B: đã sử dụng.
- Mật khẩu mới: Test@2026b.
EXP: 1. Cả hai yêu cầu bị từ chối, không cấp token đăng nhập.
2. Không thay đổi trạng thái hoặc mật khẩu của tài khoản.

## TC-01-02-01-001 | Từ chối truy cập khi thiếu/hết hạn token
COND: 1. Trình duyệt chưa đăng nhập (hoặc đã đăng xuất / xóa phiên lưu trữ trên trình duyệt).
 2. Biết đường dẫn một màn hình nghiệp vụ nội bộ (ví dụ danh sách nhân viên).
STEPS: 1. Mở trực tiếp đường dẫn trang danh sách nhân viên khi chưa đăng nhập.
 2. Đăng nhập thành công, sau đó xóa phiên đăng nhập / đợi phiên hết hạn rồi bấm tải lại trang hoặc bấm chuyển trang dữ liệu.
DATA: - Đường dẫn thử nghiệm = "Trang danh sách nhân viên"
 - Trạng thái phiên = "Chưa đăng nhập / Đã hết hạn"
EXP: 1. Hệ thống từ chối truy cập, không hiển thị bất kỳ dữ liệu nghiệp vụ nào.
 2. Tự động chuyển hướng về màn hình "Đăng nhập" kèm thông báo phiên làm việc đã hết hạn.

## TC-01-03-01-001 | Đặt lại mật khẩu theo luồng quên mật khẩu
COND: 1. Tài khoản thử nghiệm ACTIVE, có email nhận được OTP.
2. Dịch vụ email và Redis hoạt động.
STEPS: 1. Chọn Quên mật khẩu tại màn hình Đăng nhập, nhập email và gửi yêu cầu.
2. Lấy OTP 6 chữ số từ email thử nghiệm.
3. Nhập OTP, mật khẩu mới và xác nhận mật khẩu.
4. Hoàn tất đặt lại, thử đăng nhập với mật khẩu mới và mật khẩu cũ.
DATA: - Email: tài khoản thử nghiệm ACTIVE.
- OTP: 6 chữ số nhận qua email.
- Mật khẩu mới và xác nhận: Reset@2026a.
EXP: 1. OTP được gửi đến đúng email.
2. Mật khẩu được đổi thành công; OTP đã sử dụng không còn hiệu lực.
3. Đăng nhập bằng mật khẩu mới thành công, mật khẩu cũ bị từ chối.

## TC-01-03-01-002 | Từ chối sử dụng mã đặt lại mật khẩu không hợp lệ
COND: 1. Đã yêu cầu OTP đặt lại mật khẩu cho tài khoản ACTIVE.
2. Biết mật khẩu hiện tại của tài khoản thử nghiệm.
STEPS: 1. Nhập OTP 6 chữ số khác OTP được gửi, nhập mật khẩu mới hợp lệ và xác nhận.
2. Gửi yêu cầu đặt lại mật khẩu.
3. Thử đăng nhập bằng mật khẩu cũ và mật khẩu mới.
DATA: - OTP sai: chọn 6 chữ số khác OTP thực tế.
- Mật khẩu mới và xác nhận: Reset@2026b.
EXP: 1. Hệ thống từ chối yêu cầu, báo OTP không hợp lệ.
2. Không đổi mật khẩu; mật khẩu cũ vẫn dùng được, mật khẩu mới bị từ chối.

## TC-01-03-02-001 | Đổi mật khẩu bằng mật khẩu hiện tại hợp lệ
COND: 1. Đã đăng nhập bằng tài khoản thử nghiệm ACTIVE.
2. Biết mật khẩu hiện tại.
STEPS: 1. Mở Cài đặt tài khoản → Bảo mật & Mật khẩu.
2. Nhập mật khẩu hiện tại, mật khẩu mới và xác nhận.
3. Lưu thay đổi.
4. Đăng xuất, thử đăng nhập bằng mật khẩu mới rồi mật khẩu cũ.
DATA: - Mật khẩu hiện tại: mật khẩu fixture.
- Mật khẩu mới và xác nhận: Change@2026a (khác mật khẩu cũ).
EXP: 1. Hệ thống đổi mật khẩu thành công.
2. Mật khẩu mới đăng nhập được; mật khẩu cũ bị từ chối.
3. Refresh token trước khi đổi bị thu hồi.

## TC-01-03-02-002 | Từ chối đổi mật khẩu khi mật khẩu hiện tại không đúng
COND: 1. Đã đăng nhập tài khoản thử nghiệm ACTIVE.
2. Có mật khẩu hiện tại hợp lệ để đối chiếu.
STEPS: 1. Mở Cài đặt tài khoản → Bảo mật & Mật khẩu.
2. Nhập sai mật khẩu hiện tại, nhập mật khẩu mới hợp lệ và xác nhận.
3. Lưu thay đổi.
4. Kiểm tra mật khẩu cũ vẫn dùng được.
DATA: - Mật khẩu hiện tại nhập sai: Wrong@2026a.
- Mật khẩu mới và xác nhận: Change@2026b.
EXP: 1. Hệ thống từ chối, báo mật khẩu hiện tại không đúng.
2. Không thay đổi mật khẩu của tài khoản.

## TC-01-05-01-001 | Tạo tài khoản chờ kích hoạt
COND: Admin có quyền tạo tài khoản; email và username mới.
STEPS: 1. Tạo tài khoản bằng email và username hợp lệ.
2. Kiểm tra trạng thái và email kích hoạt.
DATA: Email QA chưa sử dụng; username qa.auth01
EXP: Tạo một tài khoản PENDING_ACTIVATION, gửi thông tin kích hoạt. Không khẳng định tự liên kết hồ sơ hoặc gán vai trò.

## TC-01-05-03-001 | Khóa tài khoản và ngăn đăng nhập
COND: 1. Admin có quyền khóa tài khoản.
2. Tài khoản thử nghiệm ACTIVE và đã có refresh token còn hạn.
STEPS: 1. Admin mở Tài khoản người dùng, chọn tài khoản thử nghiệm và khóa.
2. Kiểm tra trạng thái tài khoản.
3. Thử đăng nhập tài khoản đó bằng mật khẩu đúng.
4. Thử refresh bằng token trước khi khóa.
DATA: - User ID: tài khoản thử nghiệm ACTIVE.
- Mật khẩu đúng của fixture.
- Refresh token trước khi khóa.
EXP: 1. Tài khoản chuyển sang LOCKED.
2. Đăng nhập bị từ chối với thông báo tài khoản bị khóa.
3. Refresh token trước khi khóa không thể làm mới phiên.

## TC-01-05-03-002 | Mở khóa tài khoản và cho phép đăng nhập lại
COND: 1. Admin có quyền mở khóa.
2. Có tài khoản thử nghiệm LOCKED đã từng kích hoạt và có mật khẩu.
STEPS: 1. Admin mở Tài khoản người dùng, chọn tài khoản bị khóa và mở khóa.
2. Kiểm tra trạng thái tài khoản.
3. Đăng nhập bằng thông tin hợp lệ của tài khoản vừa mở khóa.
DATA: - User ID: tài khoản LOCKED đã có password hash.
- Email/username và mật khẩu fixture.
EXP: 1. Tài khoản chuyển sang ACTIVE.
2. Đăng nhập thành công và nhận phiên hợp lệ.
3. Quyền của tài khoản không thay đổi do thao tác mở khóa.

## TC-01-05-04-001 | Chỉ gửi lại kích hoạt cho tài khoản chờ kích hoạt
COND: Có tài khoản PENDING_ACTIVATION và ACTIVE.
STEPS: Gửi lại kích hoạt cho từng tài khoản.
DATA: Hai trạng thái tài khoản
EXP: Tài khoản chờ kích hoạt được cấp lại; ACTIVE bị CANNOT_RESEND_ACTIVATION.

## TC-02-01-02-001 | Tạo vai trò khi bỏ trống hoặc trùng mã
COND: 1. Đã đăng nhập bằng tài khoản Admin.
 2. Đang mở hộp thoại "Tạo vai trò mới".
STEPS: 1. Để trống Mã vai trò và Tên vai trò rồi bấm "Lưu".
 2. Nhập Mã vai trò đã tồn tại trên hệ thống rồi bấm "Lưu".
DATA: - Lần 1: Mã vai trò = "", Tên vai trò = ""
 - Lần 2: Mã vai trò = "HR_MANAGER", Tên vai trò = "Nhân sự"
EXP: 1. Lần 1: Hiển thị cảnh báo bắt buộc nhập dưới các trường trống.
 2. Lần 2: Hệ thống từ chối tạo và báo mã vai trò đã tồn tại.

## TC-02-02-01-001 | Gán quyền chức năng và kiểm tra người dùng được phép thao tác
COND: 1. Đăng nhập bằng tài khoản Admin có quyền phù hợp.
2. Có vai trò thử nghiệm R_QA chưa có quyền xem nhân viên, tài khoản NV001 mang vai trò này.
STEPS: 1. Gán quyền xem trong ma trận.
2. Đăng nhập lại bằng NV001.
3. Mở chức năng nhân viên.
DATA: - Quyền xem danh sách nhân viên
- R_QA
- NV001
EXP: 1. Quyền được lưu và NV001 truy cập được chức năng trong phạm vi đã cấp.

## TC-02-02-01-002 | Thu hồi quyền chức năng và kiểm tra quyền không còn hiệu lực
COND: 1. Đăng nhập bằng tài khoản Admin có quyền phù hợp.
2. NV001 có quyền xem nhân viên từ vai trò R_QA và không có quyền từ vai trò khác.
STEPS: 1. Bỏ chọn quyền rồi lưu.
2. Làm mới phiên NV001.
3. Truy cập màn hình và API tương ứng.
DATA: - R_QA
- quyền xem nhân viên
EXP: 1. Không còn quyền truy cập chức năng.
2. Yêu cầu trực tiếp cũng bị từ chối.

## TC-02-03-01-001 | Lưu cấu hình phạm vi dữ liệu theo vai trò và kiểm tra dữ liệu được phép truy cập
COND: 1. Đăng nhập bằng tài khoản Admin có quyền phù hợp.
2. Có hai phòng ban A/B và nhân viên thử nghiệm thuộc A.
3. Tài khoản quản lý A.
STEPS: 1. Gán phạm vi phòng ban cho quyền xem hồ sơ.
2. Đăng nhập quản lý A.
3. Đối chiếu danh sách và truy cập trực tiếp hai hồ sơ.
DATA: - Phạm vi Phòng ban
- NV001 thuộc A
- NV002 thuộc B
EXP: 1. Dữ liệu A được truy cập.
2. B ngoài phạm vi không được trả về.

## TC-02-04-01-001 | Gán vai trò cho người dùng và kiểm tra quyền được cấp
COND: 1. Đăng nhập bằng tài khoản Admin có quyền phù hợp.
2. Có tài khoản NV001 và vai trò R_QA chứa quyền xem chức năng X.
STEPS: 1. Mở quản lý gán vai trò.
2. Gán R_QA cho NV001.
3. Kiểm tra quyền hiệu lực và đăng nhập lại.
DATA: - NV001
- R_QA
EXP: 1. Gán vai trò đúng người.
2. NV001 nhận quyền X theo phạm vi đã cấp.

## TC-02-06-01-001 | Chặn chức năng ngoài quyền
COND: 1. Đã đăng nhập bằng tài khoản Nhân viên thường (không có quyền quản trị nhân sự/bảng lương).
STEPS: 1. Kiểm tra thanh menu bên trái xem các mục quản trị (Quản lý nhân sự, Bảng lương, Phân quyền) có bị ẩn không.
 2. Dán trực tiếp đường dẫn màn hình quản trị hoặc thử mở hộp thoại tạo mới nhân viên / thao tác duyệt lương bằng tài khoản Nhân viên.
DATA: - Tài khoản thử nghiệm = "emp@cyclosa.com (Vai trò: Nhân viên)"
 - Chức năng ngoài quyền = "Tạo hồ sơ nhân viên / Quản lý kỳ lương"
EXP: 1. Menu không hiển thị các chức năng ngoài quyền.
 2. Khi cố truy cập trực tiếp hoặc gửi thao tác ngoài quyền, hệ thống từ chối thực hiện và hiển thị thông báo không có quyền truy cập.

## TC-02-06-02-001 | Giới hạn dữ liệu theo phạm vi
COND: 1. Đã đăng nhập bằng tài khoản Trưởng phòng/HR được phân quyền phạm vi "Phòng ban A" thuộc Công ty A.
 2. Có hồ sơ nhân viên thuộc Phòng ban B hoặc Công ty B (ngoài phạm vi).
STEPS: 1. Mở màn hình "Danh sách nhân viên" và quan sát dữ liệu hiển thị.
 2. Thử mở trực tiếp trang chi tiết hồ sơ của một nhân viên thuộc Phòng ban B hoặc Công ty B.
 3. Thử bấm "Chỉnh sửa" và lưu thay đổi trên hồ sơ ngoài phạm vi đó.
DATA: - Người thao tác = "Quản lý Phòng ban A (Công ty A)"
 - Hồ sơ mục tiêu = "NV999 (thuộc Phòng ban B / Công ty B)"
EXP: 1. Người dùng không xem được chi tiết và không chỉnh sửa được hồ sơ thuộc phòng ban/công ty ngoài phạm vi.
 2. Hệ thống từ chối hoặc báo không tìm thấy / không có quyền truy cập.

## TC-22-01-01-001 | Ghi nhận thay đổi nghiệp vụ quan trọng: Tạo/sửa/duyệt hồ sơ nhạy cảm → log có người thực hiện, thời điểm và hành động; không ghi PII thô không cần thiết.
COND: 1. Đã đăng nhập bằng tài khoản có quyền tạo, chỉnh sửa hồ sơ và tài khoản có quyền phê duyệt hồ sơ.
2. Chức năng nhật ký kiểm toán đang hoạt động.
3. Có hồ sơ để thực hiện các thao tác kiểm thử.
STEPS: 1. Đăng nhập bằng tài khoản người tạo, thực hiện tạo hồ sơ mới và lưu lại.
2. Đăng nhập bằng tài khoản người chỉnh sửa, thay đổi thông tin hồ sơ và lưu lại.
3. Đăng nhập bằng tài khoản người duyệt, thực hiện phê duyệt hồ sơ.
4. Truy cập nhật ký kiểm toán, kiểm tra các bản ghi tương ứng với ba thao tác trên.
5. Kiểm tra thông tin người thực hiện, thời điểm, hành động và dữ liệu cũ/mới trong từng bản ghi.
6. Kiểm tra các trường thông tin cá nhân trong nội dung nhật ký để xác định dữ liệu đã được che hay chưa.
DATA: - Tài sản: TS001.
- Nhân viên: NV001.- Mã hồ sơ: HR001.
- Người tạo: USER001.
- Người chỉnh sửa: USER002.
- Người duyệt: USER003.
- Họ tên: Nguyen Van A.
- Số điện thoại: 0987654321.
- Email: nguyenvana@example.com.
- CCCD: 079012345678.
- Các thao tác: Tạo, sửa, duyệt hồ sơ.
EXP: 1. Cấp phát thành công.
2. Trạng thái tài sản được cập nhật thành đã cấp phát.
3. Người nhận được cập nhật thành NV001.1. Hệ thống ghi nhận nhật ký tương ứng với các thao tác tạo, sửa và duyệt hồ sơ.
2. Mỗi bản ghi thể hiện đúng người thực hiện, thời điểm, hành động và đối tượng bị tác động.
3. Thông tin dữ liệu cũ và mới được ghi nhận tương ứng với thao tác nghiệp vụ.
4. Các thông tin nhạy cảm phải được che hoặc loại bỏ theo quy tắc bảo vệ dữ liệu; không để lộ PII thô không cần thiết trong nhật ký.
5. Nhật ký chỉ được ghi nhận sau khi thao tác nghiệp vụ hoàn tất thành công.

## TC-22-03-01-001 | Xuất nhật ký kiểm toán và đối chiếu dữ liệu theo bộ lọc
COND: 1. Đăng nhập bằng tài khoản Người có quyền kiểm toán có quyền phù hợp.
2. Có nhật ký kiểm toán từ nhiều người/thời gian.
3. Người dùng có quyền xuất.
STEPS: 1. Áp dụng bộ lọc.
2. Xuất nhật ký.
3. Đối chiếu số dòng và nội dung với kết quả lọc.
DATA: - Bộ lọc 01–15/12/2026
- hành động CREATE
EXP: 1. Tệp xuất chỉ chứa bản ghi đúng phạm vi/bộ lọc, đúng người/thời gian/hành động.

## TC-22-03-01-002 | Kiểm tra giới hạn 50.000 bản ghi xuất
COND: Có môi trường QA có thể tạo bộ dữ liệu audit lớn hoặc mock repository.
STEPS: Xuất với tập kết quả dưới và trên 50.000 bản ghi.
DATA: 49.999 / 50.001 bản ghi
EXP: Không xuất quá giới hạn 50.000 bản ghi; ghi nhận phản hồi thực tế.

## TC-22-04-01-001 | Kiểm tra người không có quyền không truy cập được nhật ký kiểm toán
COND: 1. Đăng nhập bằng tài khoản Người có quyền kiểm toán có quyền phù hợp.
2. NV001 không có quyền đọc nhật ký kiểm toán.
STEPS: 1. Đăng nhập NV001.
2. Thử mở màn hình và gửi yêu cầu trực tiếp.
DATA: - NV001
- URL/API nhật ký
EXP: 1. Không trả dữ liệu nhật ký.
2. Yêu cầu bị từ chối dù truy cập trực tiếp.

## TC-22-02-02-001 | Tra cứu lịch sử theo đối tượng
COND: Có audit.view và đối tượng có lịch sử
STEPS: Gọi API entity; đối chiếu sự kiện
DATA: Đối tượng thử nghiệm
EXP: Chỉ trả nhật ký đúng đối tượng

## TC-27-01-02-001 | Kiểm tra quyền đối tượng và phạm vi dữ liệu
COND: Có tài khoản thuộc phạm vi khác nhau
STEPS: Kiểm tra truy cập đối tượng ở hồ sơ, phiếu lương, phê duyệt, tài liệu
DATA: Dữ liệu giả lập
EXP: Không đọc hoặc sửa dữ liệu ngoài quyền

## TC-27-02-01-001 | Kiểm tra kết nối bảo mật
COND: Môi trường mục tiêu có HTTPS
STEPS: Kiểm tra cấu hình và kết nối; không sử dụng dữ liệu thật
DATA: Kết nối thử nghiệm
EXP: Dữ liệu nhạy cảm truyền qua kênh mã hóa theo yêu cầu

## TC-27-02-02-001 | Kiểm tra bảo vệ dữ liệu nhạy cảm khi lưu trữ
COND: Có quyền kiểm tra cấu hình môi trường thử nghiệm
STEPS: Rà soát cấu hình lưu trữ, bản sao lưu và trường nhạy cảm
DATA: Dữ liệu giả lập
EXP: Đáp ứng yêu cầu mã hóa và bảo vệ dữ liệu đã duyệt

## TC-27-03-01-001 | Kiểm tra ngăn sửa hoặc xóa nhật ký trái quyền
COND: Có nhật ký thử nghiệm
STEPS: Thử thao tác sửa/xóa bằng tài khoản ứng dụng không có quyền
DATA: Nhật ký thử nghiệm
EXP: Nhật ký không bị thay đổi trái quyền
