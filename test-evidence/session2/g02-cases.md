## TC-03-01-01-001 | Thêm công ty với thông tin doanh nghiệp hợp lệ
COND: 1. Đăng nhập bằng tài khoản Admin/HR quản lý tổ chức có quyền phù hợp.
2. Admin có quyền quản lý công ty.
3. Mã công ty chưa có.
STEPS: 1. Mở danh mục công ty.
2. Nhập thông tin bắt buộc.
3. Lưu và mở lại.
DATA: - CT_QA01
- Công ty kiểm thử
- mã số thuế hợp lệ của fixture
EXP: 1. Công ty được tạo với mã và thông tin chính xác.

## TC-03-02-01-001 | Quản lý cây tổ chức: Tạo đơn vị trực thuộc và điều chuyển đơn vị → cây tổ chức và quan hệ cha-con hiển thị đúng, không tạo vòng lặp.
COND: 1. Đã đăng nhập hệ thống bằng tài khoản có quyền quản lý cơ cấu tổ chức.
2. Đang ở màn hình "Sơ đồ Cơ cấu Tổ chức" (menu "Cơ cấu tổ chức" → "Sơ đồ tổ chức & Phòng ban") và đã chọn công ty "Công ty Cổ phần Tập đoàn CYCLOSA".
3. Cây tổ chức đã có sẵn các đơn vị theo thứ tự: Ban Tổng Giám đốc → Khối Công nghệ & Sản phẩm → Phòng Phát triển Phần mềm.
STEPS: 1. Tại dòng "Khối Công nghệ & Sản phẩm", bấm nút + để thêm đơn vị trực thuộc.
2. Nhập mã đơn vị, tên phòng ban/đơn vị và ngày hiệu lực áp dụng; giữ nguyên đơn vị cấp trên là "Khối Công nghệ & Sản phẩm", sau đó bấm "Tạo phòng ban".
3. Tiếp tục tạo một đơn vị con trực thuộc đơn vị vừa tạo.
4. Tại đơn vị "Khối Công nghệ & Sản phẩm", bấm menu ⋮ → chọn "Điều chuyển vị trí". Thử chọn chính đơn vị này hoặc đơn vị con cháu của nó trong ô "Chuyển sang làm cấp dưới của *". Có thể thử kéo thả đơn vị cha vào đơn vị con trên cây tổ chức.
5. Chọn đơn vị con cấp dưới vừa tạo, mở "Điều chuyển vị trí", chọn "Phòng Phát triển Phần mềm" làm đơn vị cấp trên mới. Kiểm tra mục "Xem trước tác động di dời", sau đó bấm "Xác nhận điều chuyển".
DATA: - Đơn vị trực thuộc 1:
Mã đơn vị = DEPT_DATA.
Tên = Phòng Dữ liệu & AI.
Đơn vị cấp trên = Khối Công nghệ & Sản phẩm.
Ngày hiệu lực = ngày hiện tại.
- Đơn vị trực thuộc 2:
Mã đơn vị = TEAM_BE.
Tên = Nhóm Backend.
Đơn vị cấp trên = Phòng Dữ liệu & AI.
- Điều chuyển vòng lặp: Chuyển Khối Công nghệ & Sản phẩm thành cấp dưới của Phòng Dữ liệu & AI hoặc Nhóm Backend.
- Điều chuyển hợp lệ: Chuyển Nhóm Backend thành cấp dưới của Phòng Phát triển Phần mềm.
EXP: 1. Hệ thống tạo thành công hai đơn vị mới và hiển thị thông báo "Tạo phòng ban mới thành công!". Cây tổ chức hiển thị đúng quan hệ cha-con: Khối Công nghệ & Sản phẩm → Phòng Dữ liệu & AI → Nhóm Backend.
2. Khi thử chuyển Khối Công nghệ & Sản phẩm vào chính nó hoặc đơn vị con cháu của nó, hệ thống hiển thị cảnh báo "Phát hiện vòng lặp phân cấp: Không thể chuyển vào phòng ban cấp con cháu trực thuộc." và khóa nút "Xác nhận điều chuyển". Nếu kéo thả trực tiếp trên cây vào nhánh con, hệ thống chặn thao tác và hiển thị lỗi không thể chuyển vào cấp dưới.
3. Khi điều chuyển hợp lệ Nhóm Backend sang trực thuộc Phòng Phát triển Phần mềm, hệ thống hiển thị thông báo "Điều chuyển phòng ban thành công!". Cây tổ chức được cập nhật chính xác, Nhóm Backend nằm trực thuộc Phòng Phát triển Phần mềm và không phát sinh vòng lặp phân cấp.

## TC-03-02-01-002 | Chặn di chuyển phòng ban xuống đơn vị con của chính nó
COND: Cây A → B → C.
STEPS: Thử chuyển A vào C; đọc lại cây.
DATA: A; C
EXP: Không tạo chu trình; cây thật không đổi.

## TC-03-02-02-001 | Kiểm tra xử lý khi xóa phòng ban còn đơn vị trực thuộc
COND: 1. Đăng nhập bằng tài khoản Admin/HR quản lý tổ chức có quyền phù hợp.
2. Phòng ban QA_PARENT còn một đơn vị con QA_CHILD.
STEPS: 1. Mở cây tổ chức.
2. Thử xóa QA_PARENT.
3. Kiểm tra quan hệ cha-con sau thao tác.
DATA: - QA_PARENT
- QA_CHILD
EXP: 1. Không xóa gây mất hoặc bỏ rơi đơn vị con.
2. Hệ thống thông báo ràng buộc hoặc yêu cầu xử lý con trước.

## TC-03-03-01-001 | Bật/tắt cờ kế thừa quyền trên phiên bản phòng ban
COND: Có phòng ban và phiên bản hiện hành.
STEPS: 1. Bật cờ kế thừa, tải lại chi tiết.
2. Tắt cờ và kiểm tra lại.
DATA: isPermissionInherited=true/false
EXP: Giá trị cờ được lưu trên phiên bản mới nhất. Không kết luận quyền hiệu lực thay đổi khi chưa kiểm chứng cơ chế áp dụng.

## TC-03-04-01-001 | Tạo chi nhánh và liên kết đúng công ty, khu vực
COND: 1. Đăng nhập bằng tài khoản Admin/HR quản lý tổ chức có quyền phù hợp.
2. Có công ty CT_QA và khu vực MB.
STEPS: 1. Tạo chi nhánh với công ty/khu vực đã có.
2. Lưu và kiểm tra liên kết.
DATA: - CN_QA01
- Hà Nội QA
- CT_QA
- MB
EXP: 1. Chi nhánh nằm đúng công ty và khu vực.
2. Mã không bị trùng.

## TC-03-06-01-001 | Thiết lập chức danh và cấp bậc để sử dụng trong phân công nhân sự
COND: 1. Đăng nhập bằng tài khoản Admin/HR quản lý tổ chức có quyền phù hợp.
2. Có công ty và phòng ban thử nghiệm.
STEPS: 1. Tạo chức danh và cấp bậc.
2. Mở phân công nhân viên.
3. Chọn hai danh mục vừa tạo và lưu.
DATA: - Chức danh QA Engineer
- cấp bậc Junior
- NV001
EXP: 1. Danh mục khả dụng trong phân công.
2. Hồ sơ ghi đúng chức danh/cấp bậc.

## TC-03-08-02-001 | Kiểm tra xóa trung tâm chi phí có liên kết
COND: Có trung tâm chi phí thử nghiệm
STEPS: Thử xóa bản ghi có liên kết; kiểm tra dữ liệu liên quan
DATA: Trung tâm chi phí có liên kết
EXP: Không làm mất toàn vẹn dữ liệu

## TC-04-01-01-001 | Tạo hồ sơ hợp lệ và chống trùng
COND: 1. Đã đăng nhập bằng tài khoản HR.
 2. Đang mở màn hình "Tiếp nhận nhân sự mới".
STEPS: 1. Nhập đầy đủ thông tin nhân viên mới (chưa trùng email, mã số thuế, số giấy tờ định danh) rồi bấm "Lưu".
 2. Mở lại màn hình tạo mới, nhập trùng mã số thuế (hoặc số CCCD/email tài khoản) của nhân viên đã có rồi bấm "Lưu".
 3. Bỏ trống Họ, Tên hoặc Phòng ban rồi bấm "Lưu".
DATA: - Lần 1: Họ = "Nguyễn", Tên = "Văn A", Email = "vana@cyclosa.com", Mã số thuế = "0987654321"
 - Lần 2: Mã số thuế = "0987654321" (trùng)
 - Lần 3: Họ = "", Tên = "", Phòng ban = ""
EXP: 1. Lần 1: Tạo hồ sơ thành công, tự sinh mã nhân viên và hiển thị trên danh sách.
 2. Lần 2: Hệ thống từ chối lưu và thông báo dữ liệu định danh/mã số thuế/email đã tồn tại.
 3. Lần 3: Hệ thống báo lỗi bắt buộc nhập và không tạo bản ghi.

## TC-04-02-01-001 | Cập nhật hồ sơ nhân viên và kiểm tra dữ liệu được lưu đúng
COND: 1. Đăng nhập bằng tài khoản HR có quyền phù hợp.
2. HR có quyền sửa hồ sơ NV001.
STEPS: 1. Mở hồ sơ NV001.
2. Sửa thông tin liên hệ.
3. Lưu rồi mở lại.
DATA: - Số điện thoại fixture mới
- địa chỉ liên hệ Hà Nội
EXP: 1. Thông tin liên hệ mới được lưu đúng.
2. Mã nhân viên và phân công không đổi.

## TC-04-03-01-001 | Lưu lịch sử phân công
COND: 1. Đã đăng nhập bằng tài khoản HR.
 2. Nhân viên NV-2026-00001 đang có phân công công tác hiệu lực từ 01/01/2026.
STEPS: 1. Mở chi tiết hồ sơ nhân viên, chuyển sang tab "Quá trình công tác / Phân công".
 2. Bấm "Thêm phân công mới", chọn phòng ban/chi nhánh/chức danh mới với ngày hiệu lực 01/06/2026 rồi bấm "Lưu".
 3. Quan sát phân công hiện tại và danh sách lịch sử công tác bên dưới.
DATA: - Nhân viên = "NV-2026-00001"
 - Phòng ban mới = "Phòng Kinh doanh"
 - Ngày hiệu lực mới = "01/06/2026"
 - Lý do = "Điều chuyển"
EXP: 1. Lưu thành công phân công mới.
 2. Thông tin công tác hiện tại cập nhật theo phân công mới.
 3. Lịch sử phân công cũ (từ 01/01/2026) vẫn còn nguyên và tra cứu được trong danh sách.

## TC-04-04-01-001 | Thêm người phụ thuộc và kiểm tra liên kết với đúng nhân viên
COND: 1. Đăng nhập bằng tài khoản HR có quyền phù hợp.
2. HR có quyền quản lý hồ sơ NV001.
3. Chưa có người phụ thuộc thử nghiệm.
STEPS: 1. Mở hồ sơ NV001.
2. Thêm người phụ thuộc.
3. Lưu và đối chiếu hồ sơ khác.
DATA: - Người phụ thuộc Nguyễn Văn B
- quan hệ Con
- ngày sinh 01/06/2020
EXP: 1. Người phụ thuộc xuất hiện đúng hồ sơ NV001, không gắn vào nhân viên khác.

## TC-04-06-01-001 | Thay đổi trạng thái nhân viên và ghi nhận lịch sử
COND: 1. Đăng nhập bằng tài khoản HR có quyền phù hợp.
2. HR có quyền thay đổi trạng thái.
3. NV001 có trạng thái cho phép chuyển.
STEPS: 1. Ghi trạng thái ban đầu.
2. Thực hiện thay đổi với lý do.
3. Mở lịch sử trạng thái.
DATA: - NV001
- trạng thái đích hợp lệ theo vòng đời
- ngày hiệu lực 01/12/2026
EXP: 1. Trạng thái đích và ngày hiệu lực đúng.
2. Lịch sử còn trạng thái cũ.

## TC-04-06-02-001 | Ghi nhận kết quả đánh giá thử việc
COND: 1. Đăng nhập bằng tài khoản HR có quyền phù hợp.
2. NV001 đang thử việc và HR/quản lý có quyền đánh giá.
STEPS: 1. Mở đánh giá thử việc.
2. Nhập kết quả và nhận xét.
3. Lưu và xem lại.
DATA: - NV001
- đánh giá Đạt
- nhận xét Hoàn thành mục tiêu thử việc
EXP: 1. Kết quả đánh giá được lưu đúng nhân viên và kỳ thử việc.

## TC-04-06-03-001 | Xác nhận chính thức sau đánh giá thử việc đạt và đã duyệt
COND: Nhân viên PROBATION; đánh giá mới nhất PASSED và APPROVED.
STEPS: 1. Kiểm tra eligibility.
2. Xác nhận chính thức.
3. Xem lịch sử trạng thái.
DATA: PROBATION; PASSED; APPROVED
EXP: eligible=true; tạo lịch sử ACTIVE từ ngày hiện tại.

## TC-04-06-03-002 | Chặn chuyển chính thức khi đánh giá chưa đạt/chưa duyệt hoặc không thử việc
COND: Có nhân viên PROBATION với đánh giá chưa duyệt và nhân viên ACTIVE.
STEPS: 1. Kiểm tra điều kiện với từng nhân viên.
2. Gọi xác nhận chính thức.
DATA: PROBATION + PASSED/PENDING; PROBATION + FAILED; ACTIVE
EXP: eligible=false; PROBATION_NOT_PASSED khi xác nhận; không tạo lịch sử ACTIVE mới.

## TC-04-07-01-001 | Nhân viên tự xem đúng hồ sơ của mình
COND: Tài khoản gắn hồ sơ nhân viên
STEPS: Gọi GET /api/v1/me/profile; đối chiếu hồ sơ
DATA: Tài khoản nhân viên thử nghiệm
EXP: Chỉ trả hồ sơ của người đăng nhập

## TC-04-07-02-001 | Nhân viên chỉ sửa trường cá nhân được phép
COND: Tài khoản gắn hồ sơ nhân viên
STEPS: Cập nhật điện thoại, email, địa chỉ; thử thay đổi trường quản trị
DATA: Dữ liệu giả lập
EXP: Chỉ trường cá nhân được phép thay đổi; trường quản trị giữ nguyên

## TC-04-08-01-001 | Lọc danh sách nhân viên theo phạm vi
COND: Chuẩn bị dữ liệu nhiều phòng ban/công ty
STEPS: Kiểm tra từng phạm vi OWN, TEAM, DEPARTMENT, COMPANY, ALL
DATA: Tài khoản và hồ sơ giả lập theo phạm vi
EXP: Chỉ trả bản ghi nằm trong phạm vi được cấp

## TC-04-08-02-001 | Từ chối xem hồ sơ ngoài phạm vi
COND: Tài khoản có quyền xem giới hạn
STEPS: Gọi xem chi tiết hồ sơ trong và ngoài phạm vi
DATA: Hai hồ sơ giả lập
EXP: Hồ sơ ngoài phạm vi bị từ chối

## TC-04-08-03-001 | Từ chối cập nhật hồ sơ ngoài phạm vi
COND: Tài khoản có quyền cập nhật giới hạn
STEPS: Thử cập nhật hồ sơ ngoài phạm vi; đối chiếu dữ liệu
DATA: Hồ sơ thử nghiệm ngoài phạm vi
EXP: Từ chối; dữ liệu giữ nguyên

## TC-15-02-02-001 | Tạo phiếu điều chuyển hợp lệ
COND: 1. Đăng nhập bằng tài khoản HR có quyền phù hợp.
2. HR có quyền điều chuyển.
3. NV001 có phân công hiện tại và phòng đích hợp lệ.
STEPS: 1. Tạo phiếu điều chuyển.
2. Chọn phân công đích.
3. Lưu nháp.
DATA: - NV001
- phòng A → B
- hiệu lực 01/01/2027
EXP: 1. Phiếu lưu đúng nguồn/đích và ngày hiệu lực.
2. Phân công thật chưa thay đổi.

## TC-15-03-01-001 | Chặn áp dụng đề xuất chưa duyệt và bỏ trống trường bắt buộc
COND: 1. Đã đăng nhập bằng tài khoản HR.
 2. Có một đề xuất điều chuyển đang ở trạng thái "Chờ phê duyệt".
STEPS: 1. Mở hộp thoại "Tạo đề xuất điều chuyển", để trống nhân viên hoặc ngày hiệu lực rồi bấm "Lưu".
 2. Mở đề xuất đang "Chờ phê duyệt" và thử bấm "Áp dụng điều chuyển".
DATA: - Lần 1: Nhân viên = "", Ngày hiệu lực = ""
 - Lần 2: Trạng thái đề xuất = "Chờ phê duyệt"
EXP: 1. Lần 1: Hệ thống báo lỗi yêu cầu nhập đủ các trường bắt buộc.
 2. Lần 2: Nút áp dụng bị ẩn/khóa hoặc hệ thống từ chối áp dụng vì đề xuất chưa được phê duyệt.

## TC-15-04-01-001 | Hủy phiếu điều chuyển và kiểm tra phân công hiện tại không đổi
COND: 1. Đăng nhập bằng tài khoản HR có quyền phù hợp.
2. Phiếu DC001 ở trạng thái cho phép hủy.
STEPS: 1. Hủy phiếu.
2. Xem trạng thái và hồ sơ NV001.
DATA: - DC001
- NV001 đang ở phòng A
EXP: 1. Phiếu bị hủy.
2. Phân công hiện tại và lịch sử không bị sửa.

## TC-15-05-01-001 | Từ chối phiếu điều chuyển và kiểm tra trạng thái
COND: 1. Đăng nhập bằng tài khoản HR có quyền phù hợp.
2. DC002 đang chờ duyệt, người duyệt hợp lệ.
STEPS: 1. Từ chối phiếu.
2. Kiểm tra trạng thái và phân công hiện tại.
DATA: - DC002
- lý do Chưa đủ nhân sự thay thế
EXP: 1. Phiếu bị từ chối, lưu lý do.
2. Không áp dụng điều chuyển.

## TC-15-06-01-001 | Điều chuyển có hiệu lực
COND: 1. Đã đăng nhập bằng tài khoản HR/Lãnh đạo.
 2. Có một đề xuất điều chuyển cho nhân viên NV001 sang Phòng Marketing từ ngày 15/12/2026 đã ở trạng thái "Đã phê duyệt".
STEPS: 1. Mở màn hình "Điều chuyển nhân sự", vào chi tiết đề xuất đã được phê duyệt.
 2. Bấm nút "Áp dụng điều chuyển" và xác nhận.
 3. Mở hồ sơ nhân viên NV001, kiểm tra tab "Quá trình công tác / Phân công".
DATA: - Nhân viên = "NV001"
 - Phòng ban mới = "Phòng Marketing"
 - Ngày hiệu lực = "15/12/2026"
EXP: 1. Áp dụng thành công, đề xuất chuyển sang trạng thái "Đã hoàn tất / Đã áp dụng".
 2. Hệ thống tạo phân công công tác mới cho NV001 với ngày hiệu lực 15/12/2026.
 3. Lịch sử phân công công tác cũ trước đó vẫn được giữ nguyên để tra cứu.

## TC-15-07-01-001 | Gia hạn thời gian điều chuyển tạm thời
COND: 1. Đăng nhập bằng tài khoản HR có quyền phù hợp.
2. Có điều chuyển tạm thời đang hiệu lực và được phép gia hạn.
STEPS: 1. Mở phiếu.
2. Gia hạn.
3. Kiểm tra ngày kết thúc và phân công.
DATA: - DC_TEMP
- kết thúc cũ 31/12/2026
- mới 31/01/2027
EXP: 1. Ngày kết thúc mới được ghi nhận.
2. Phân công tạm thời không bị kết thúc sớm.

## TC-15-07-01-002 | Chặn gia hạn điều chuyển không tạm thời hoặc ngày kết thúc sai
COND: Có phiếu thường và TEMPORARY_DISPATCH.
STEPS: Gia hạn phiếu thường; gia hạn phiếu tạm với newEndDate<=effectiveDate.
DATA: Phiếu thường; ngày bằng ngày hiệu lực
EXP: NOT_TEMPORARY_DISPATCH hoặc INVALID_TEMPORARY_END_DATE.

## TC-15-07-02-001 | Kết thúc điều chuyển tạm thời và kiểm tra vị trí trở về
COND: 1. Đăng nhập bằng tài khoản HR có quyền phù hợp.
2. Có điều chuyển tạm thời đang hiệu lực và vị trí gốc còn hợp lệ.
STEPS: 1. Thực hiện kết thúc/hoàn trả.
2. Kiểm tra phân công và lịch sử.
DATA: - NV001
- phòng gốc A
- phòng tạm B
EXP: 1. NV001 trở lại vị trí theo quy tắc, lưu lịch sử thời gian điều chuyển.

## TC-15-07-02-002 | Chặn hoàn trả điều chuyển tạm thời lần hai
COND: Phiếu TEMPORARY_DISPATCH đã isReturned=true.
STEPS: Gọi returnTemporaryTransfer lần nữa.
DATA: isReturned=true
EXP: ALREADY_RETURNED; không tạo phân công hồi hương thứ hai.

## TC-16-01-02-001 | Tạo kịch bản khi bỏ trống trường bắt buộc hoặc trùng mã
COND: 1. Đã đăng nhập bằng tài khoản HR.
 2. Đang mở hộp thoại "Tạo kịch bản tái cơ cấu mới".
STEPS: 1. Để trống Mã kịch bản và Tên kịch bản rồi bấm "Lưu".
 2. Nhập Mã kịch bản trùng với một kịch bản đã có rồi bấm "Lưu".
DATA: - Lần 1: Mã kịch bản = "", Tên kịch bản = ""
 - Lần 2: Mã kịch bản = "KB-2026-01", Tên kịch bản = "Kịch bản trùng"
EXP: 1. Lần 1: Hệ thống báo lỗi yêu cầu nhập đủ các trường bắt buộc.
 2. Lần 2: Hệ thống từ chối tạo và thông báo mã kịch bản đã tồn tại.

## TC-16-01-02-002 | Tạo kịch bản tái cơ cấu hợp lệ
COND: 1. Đăng nhập bằng tài khoản Admin/HR có quyền mô phỏng có quyền phù hợp.
2. Admin có quyền mô phỏng.
3. Mã kịch bản mới.
STEPS: 1. Tạo kịch bản.
2. Chọn cơ cấu cơ sở.
3. Lưu và mở lại.
DATA: - SC_QA
- tên Tái cơ cấu QA
- ngày dự kiến 01/01/2027
EXP: 1. Kịch bản được tạo độc lập với cơ cấu thực tế.

## TC-16-02-01-001 | Thành lập phòng ban trong kịch bản mà không thay đổi cơ cấu thật
COND: 1. Đăng nhập bằng tài khoản Admin/HR có quyền mô phỏng có quyền phù hợp.
2. Có kịch bản SC_QA chưa áp dụng.
STEPS: 1. Thêm phòng ban trong kịch bản.
2. Kiểm tra cây mô phỏng và cây thật.
DATA: - Phòng mới QA Lab
- cha Công nghệ
EXP: 1. Phòng mới xuất hiện đúng nhánh mô phỏng.
2. Cây thật không đổi.

## TC-16-02-02-001 | Di chuyển phòng ban trong kịch bản và kiểm tra cây mô phỏng
COND: 1. Đăng nhập bằng tài khoản Admin/HR có quyền mô phỏng có quyền phù hợp.
2. Kịch bản có phòng A/B/C và không tạo vòng lặp.
STEPS: 1. Thực hiện di chuyển C.
2. Xem cây và đối chiếu cây thực tế.
DATA: - Di chuyển C từ A sang B
EXP: 1. C thuộc B trong kịch bản.
2. Cây thật không đổi.

## TC-16-02-03-001 | Mô phỏng sáp nhập phòng ban và đối chiếu cơ cấu sau sáp nhập
COND: 1. Đăng nhập bằng tài khoản Admin/HR có quyền mô phỏng có quyền phù hợp.
2. Kịch bản có hai phòng có nhân viên và cấu trúc cho phép sáp nhập.
STEPS: 1. Chọn hai phòng.
2. Mô phỏng sáp nhập.
3. Xem cây và nhân sự liên quan.
DATA: - Phòng A và B → AB
EXP: 1. Kết quả thể hiện phòng hợp nhất và phân bổ theo phương án.
2. Không mất nhân sự hoặc sửa cây thật.

## TC-16-02-04-001 | Mô phỏng chia tách phòng ban
COND: 1. Đăng nhập bằng tài khoản Admin/HR có quyền mô phỏng có quyền phù hợp.
2. Kịch bản có phòng A với nhóm nhân viên có thể tách.
STEPS: 1. Thực hiện chia tách.
2. Phân bổ hai nhân viên.
3. Kiểm tra cây.
DATA: - A → A1/A2
- NV001 và NV002
EXP: 1. Hai phòng đích và phân bổ đúng phương án.
2. Cây thật không đổi.

## TC-16-02-05-001 | Mô phỏng giải thể phòng ban và kiểm tra tác động
COND: 1. Đăng nhập bằng tài khoản Admin/HR có quyền mô phỏng có quyền phù hợp.
2. Kịch bản có phòng A.
3. Đã xác định cách xử lý nhân sự trực thuộc.
STEPS: 1. Mô phỏng giải thể A và xử lý nhân sự.
2. Chạy kiểm tra xung đột.
DATA: - A
- NV001 chuyển B
EXP: 1. A được loại trong mô phỏng.
2. Nhân sự có nơi tiếp nhận hoặc cảnh báo nếu thiếu.

## TC-16-02-06-001 | Mô phỏng phân bổ lại nhân sự
COND: 1. Đăng nhập bằng tài khoản Admin/HR có quyền mô phỏng có quyền phù hợp.
2. Kịch bản có NV001 ở phòng A, phòng B tồn tại.
STEPS: 1. Phân bổ lại nhân viên.
2. Kiểm tra danh sách nhân sự theo phòng và hồ sơ thật.
DATA: - NV001 → B
EXP: 1. NV001 thuộc B trong kịch bản.
2. Phân công thực tế không đổi.

## TC-16-03-01-001 | Đối chiếu kết quả phân tích tác động của kịch bản
COND: 1. Đăng nhập bằng tài khoản Admin/HR có quyền mô phỏng có quyền phù hợp.
2. Kịch bản có một phòng đổi và hai nhân viên di chuyển.
STEPS: 1. Chạy phân tích tác động.
2. Đối chiếu các thay đổi đã nhập.
DATA: - SC_QA
- 2 nhân viên
- 1 phòng
EXP: 1. Báo cáo phản ánh đúng số lượng và đối tượng chịu tác động.

## TC-16-03-02-001 | Phát hiện xung đột phát sinh trong kịch bản
COND: 1. Đăng nhập bằng tài khoản Admin/HR có quyền mô phỏng có quyền phù hợp.
2. Có kịch bản với thay đổi làm nhân viên thiếu đơn vị tiếp nhận hoặc xung đột hợp lệ để kiểm tra.
STEPS: 1. Chạy kiểm tra xung đột.
2. Xem danh sách và đối tượng liên quan.
DATA: - SC_BAD
- giải thể A nhưng chưa phân bổ NV001
EXP: 1. Phát hiện xung đột, xác định đúng nhân viên/phòng ban cần xử lý.

## TC-16-03-03-001 | So sánh cơ cấu hiện tại và cơ cấu mô phỏng
COND: 1. Đăng nhập bằng tài khoản Admin/HR có quyền mô phỏng có quyền phù hợp.
2. Có cơ cấu gốc và kịch bản thêm một phòng, chuyển một nhân viên.
STEPS: 1. Mở so sánh.
2. Đối chiếu danh sách thay đổi với thao tác mô phỏng.
DATA: - SC_QA
- thêm QA Lab
- NV001 → QA Lab
EXP: 1. Hiển thị đúng phần thêm/chuyển và dữ liệu gốc không đổi.

## TC-16-04-01-001 | Mô phỏng độc lập và chuyển trạng thái kịch bản đã duyệt sang EXECUTED
COND: Có HR tạo kịch bản và người có quyền phê duyệt/thực thi.
STEPS: 1. Tạo và sửa cây mô phỏng.
2. Đối chiếu cây thật.
3. Trình duyệt, duyệt và thực thi.
4. Kiểm tra trạng thái, người/thời điểm thực thi và lịch sử.
DATA: Kịch bản có thay đổi phòng ban
EXP: Cây thật không đổi trong mô phỏng; kịch bản APPROVED chuyển EXECUTED và có lịch sử thực thi. Không dùng testcase này để xác nhận đồng bộ cây thật.

## TC-16-04-01-002 | Chặn áp dụng kịch bản chưa được phê duyệt
COND: 1. Đã đăng nhập bằng tài khoản Ban Lãnh đạo.
 2. Có một kịch bản đang ở trạng thái "Nháp" (chưa trình duyệt/chưa phê duyệt).
STEPS: 1. Mở chi tiết kịch bản đang ở trạng thái "Nháp".
 2. Kiểm tra nút "Áp dụng kịch bản" (hoặc thử gửi yêu cầu áp dụng).
DATA: - Kịch bản = "KB-DRAFT (Trạng thái: Nháp)"
EXP: 1. Nút "Áp dụng kịch bản" bị ẩn/vô hiệu hóa hoặc nếu thực hiện thì hệ thống từ chối và thông báo kịch bản chưa được phê duyệt.

## TC-16-04-02-001 | Kiểm chứng cây tổ chức thật sau thực thi kịch bản
COND: Kịch bản APPROVED chứa thay đổi phòng ban có thể đối chiếu.
STEPS: Thực thi, đọc cây thật và so sánh dữ liệu mô phỏng.
DATA: Thay đổi tên hoặc cha phòng ban trong kịch bản
EXP: Nếu tính năng áp dụng hoàn chỉnh, cây thật phải phản ánh thay đổi được duyệt; ghi nhận sai lệch nếu không.
