## TC-09-01-01-001 | Kiểm tra bố cục, danh sách hộp thư việc cần duyệt và thẻ thống kê
COND: 1. Đã đăng nhập bằng tài khoản Quản lý A.
 2. Đang ở màn hình "Quy trình phê duyệt".
STEPS: 1. Quan sát bố cục tổng thể: các thẻ thống kê số lượng hồ sơ (Chờ duyệt, Đã duyệt, Từ chối), bộ lọc tìm kiếm và bảng danh sách.
 2. Chuyển qua lại giữa các tab "Việc cần tôi duyệt", "Yêu cầu tôi đã gửi" và "Lịch sử".
 3. Bấm vào một dòng bất kỳ để mở chi tiết dòng thời gian các bước duyệt.
DATA: - Từ khóa tìm kiếm = "Hợp đồng"
 - Trạng thái lọc = "Chờ duyệt"
EXP: 1. Giao diện hiển thị rõ ràng, không vỡ khung, chữ tiếng Việt có dấu đầy đủ.
 2. Danh sách cập nhật đúng theo từng tab và bộ lọc.
 3. Màn hình chi tiết hiển thị đầy đủ tiến trình từng bước, người phụ trách và trạng thái từng bước.

## TC-09-02-01-001 | Thực thi đúng người duyệt và trạng thái
COND: 1. Đã đăng nhập hệ thống.
 2. Có một yêu cầu phê duyệt hợp đồng đang ở trạng thái "Chờ duyệt", bước 1 được giao cho Quản lý A.
 3. Có tài khoản Nhân viên B (không phải người được giao duyệt bước 1).
STEPS: 1. Đăng nhập bằng tài khoản Nhân viên B, mở màn hình "Quy trình phê duyệt", tìm yêu cầu đang chờ duyệt của Quản lý A.
 2. Bấm vào yêu cầu để mở trang chi tiết và thử bấm nút "Phê duyệt" hoặc "Từ chối".
 3. Đăng nhập lại bằng tài khoản Quản lý A, mở yêu cầu đó và bấm "Phê duyệt" để hoàn tất.
 4. Sau khi yêu cầu chuyển sang trạng thái "Đã duyệt", tiếp tục mở lại chi tiết yêu cầu và kiểm tra thao tác duyệt/từ chối lần nữa.
DATA: - Người duyệt bước 1 = "Quản lý A"
 - Người thao tác trái quyền = "Nhân viên B"
 - Nhận xét phê duyệt = "Đồng ý phê duyệt hợp đồng"
EXP: 1. Tài khoản Nhân viên B không nhìn thấy nút "Phê duyệt"/"Từ chối" hoặc nếu bấm được thì hệ thống từ chối và hiển thị thông báo không có quyền duyệt bước này.
 2. Tài khoản Quản lý A duyệt thành công, trạng thái yêu cầu đổi sang "Đã duyệt".
 3. Sau khi yêu cầu đã kết thúc ("Đã duyệt"), các nút "Phê duyệt"/"Từ chối" bị ẩn/khóa và không thể duyệt lại lần nữa.

## TC-09-02-02-001 | Người được phân công thực hiện phê duyệt bước chuyển tiếp hoặc hoàn tất quy trình
COND: 1. Đã đăng nhập bằng tài khoản Quản lý A (người được giao bước hiện tại).
 2. Đang mở màn hình chi tiết yêu cầu ở trạng thái "Chờ duyệt".
STEPS: 1. Bấm nút "Phê duyệt".
 2. Nhập nội dung nhận xét vào ô "Ghi chú / Nhận xét".
 3. Bấm "Xác nhận phê duyệt".
DATA: - Nhận xét = "Đã kiểm tra đầy đủ thông tin, đồng ý duyệt"
EXP: 1. Hiển thị thông báo phê duyệt thành công.
 2. Bước hiện tại đổi trạng thái sang "Đã duyệt" và chuyển sang bước kế tiếp (hoặc kết thúc toàn bộ quy trình nếu là bước cuối).

## TC-09-02-03-001 | Kiểm tra ràng buộc bắt buộc nhập lý do khi từ chối phê duyệt
COND: 1. Đã đăng nhập bằng tài khoản Quản lý A.
 2. Đang mở màn hình chi tiết yêu cầu ở trạng thái "Chờ duyệt".
STEPS: 1. Bấm nút "Từ chối".
 2. Để trống ô "Lý do từ chối" (hoặc nhập quá ngắn dưới 5 ký tự) rồi bấm "Xác nhận từ chối".
 3. Nhập đầy đủ lý do hợp lệ rồi bấm "Xác nhận từ chối".
DATA: - Lần 1: Lý do từ chối = ""
 - Lần 2: Lý do từ chối = "Ko"
 - Lần 3: Lý do từ chối = "Thiếu chữ ký xác nhận của trưởng bộ phận"
EXP: 1. Khi bỏ trống hoặc nhập dưới 5 ký tự: hệ thống không cho gửi, hiển thị thông báo yêu cầu nhập lý do từ chối tối thiểu 5 ký tự.
 2. Khi nhập đủ lý do hợp lệ: từ chối thành công, toàn bộ quy trình chuyển sang trạng thái "Từ chối".

## TC-09-03-01-001 | Tạo quy trình có nhiều bước duyệt và thiết lập người duyệt
COND: 1. Đăng nhập bằng tài khoản Người có quyền xử lý workflow có quyền phù hợp.
2. Admin có quyền cấu hình workflow.
3. Có quản lý A và B.
STEPS: 1. Tạo định nghĩa với hai bước theo thứ tự.
2. Lưu.
3. Mở lại cấu hình.
DATA: - WF_QA
- bước 1 A
- bước 2 B
EXP: 1. Định nghĩa lưu đúng thứ tự và người duyệt của mỗi bước.

## TC-09-03-02-001 | Kích hoạt quy trình và kiểm tra yêu cầu mới áp dụng đúng cấu hình
COND: 1. Đăng nhập bằng tài khoản Người có quyền xử lý workflow có quyền phù hợp.
2. Có định nghĩa WF_QA chưa kích hoạt và nghiệp vụ liên kết.
STEPS: 1. Kích hoạt định nghĩa.
2. Tạo yêu cầu mới.
3. Kiểm tra bước hiện tại.
DATA: - WF_QA
- yêu cầu thử REQ_QA
EXP: 1. Yêu cầu mới sử dụng phiên bản đã kích hoạt và đúng bước duyệt đầu tiên.

## TC-09-04-01-001 | Tạo ủy quyền và kiểm tra người được ủy quyền có thể duyệt đúng phạm vi
COND: 1. Đăng nhập bằng tài khoản Người có quyền xử lý workflow có quyền phù hợp.
2. Quản lý A có quyền duyệt.
3. B đủ điều kiện được ủy quyền.
STEPS: 1. Tạo ủy quyền.
2. Gửi yêu cầu thuộc phạm vi A.
3. Đăng nhập B và xử lý.
DATA: - A → B
- khoảng hiệu lực bao gồm ngày test
- REQ_QA
EXP: 1. B được duyệt trong phạm vi và thời hạn ủy quyền.
2. Quyền ngoài phạm vi không phát sinh.

## TC-09-04-01-002 | Áp dụng ủy quyền trong đúng thời gian và loại yêu cầu
COND: Có ủy quyền hiệu lực cho loại T; người duyệt gốc A.
STEPS: Gửi yêu cầu loại T trong thời gian hiệu lực; gửi loại khác hoặc ngoài kỳ.
DATA: A→B; T; thời gian hiệu lực
EXP: T trong kỳ gán B; trường hợp không phù hợp giữ A.

## TC-09-04-02-001 | Thu hồi ủy quyền và kiểm tra quyền phê duyệt sau thu hồi
COND: 1. Đăng nhập bằng tài khoản Người có quyền xử lý workflow có quyền phù hợp.
2. Có ủy quyền A → B đang hiệu lực.
3. B không có quyền độc lập.
STEPS: 1. Thu hồi ủy quyền.
2. Tạo yêu cầu mới cho A.
3. Thử duyệt bằng B.
DATA: - Ủy quyền QA
- yêu cầu mới REQ_QA2
EXP: 1. Ủy quyền hết hiệu lực.
2. B không thể duyệt thay A.

## TC-09-02-01-002 | Từ chối phê duyệt sai người được phân công
COND: Có yêu cầu chờ duyệt; tài khoản không được giao và không có quyền quản trị
STEPS: Thử phê duyệt bằng tài khoản đó
DATA: Yêu cầu thử nghiệm
EXP: Từ chối; bước duyệt và dữ liệu không đổi

## TC-09-05-01-001 | Xem yêu cầu đã gửi và lịch sử duyệt của chính mình
COND: Có hai tài khoản với lịch sử riêng
STEPS: Tra cứu my-submitted và history
DATA: Dữ liệu thử nghiệm
EXP: Chỉ trả dữ liệu phù hợp quyền và người dùng

## TC-12-01-01-001 | Thực hiện và chốt kỳ đánh giá
COND: 1. Đã đăng nhập bằng tài khoản HR/Quản lý để tạo chu kỳ đánh giá và giao mục tiêu cho nhân viên (Mục tiêu 1: trọng số 60%, Mục tiêu 2: trọng số 40%).
 2. Nhân viên đã tự đánh giá và Quản lý đã chấm điểm (90 điểm và 80 điểm).
STEPS: 1. Quản lý bấm "Chốt kết quả đánh giá" trên phiếu đánh giá.
 2. Quan sát điểm tổng hợp và xếp loại sau khi chốt.
 3. Thử bấm chốt lại hoặc sửa điểm sau khi phiếu đã chuyển trạng thái "Đã chốt"; đồng thời kiểm tra bằng tài khoản Nhân viên thường xem có sửa được kết quả không.
DATA: - Mục tiêu 1: Trọng số = "60%", Điểm quản lý = "90"
 - Mục tiêu 2: Trọng số = "40%", Điểm quản lý = "80"
EXP: 1. Chốt đánh giá thành công, điểm tổng hợp = 86.00 (90*60% + 80*40%) và cập nhật xếp loại tương ứng.
 2. Sau khi đã chốt, hệ thống khóa không cho sửa hoặc chốt lại.
 3. Nhân viên không có quyền quản trị không sửa được điểm của quản lý hoặc kết quả đã chốt.

## TC-12-01-01-002 | Chặn chốt khi chưa chấm đủ mục tiêu
COND: 1. Đang mở phiếu đánh giá có 2 mục tiêu nhưng mới chấm điểm 1 mục tiêu.
STEPS: 1. Bấm nút "Chốt kết quả đánh giá".
DATA: - Mục tiêu 1: Điểm = "90"
 - Mục tiêu 2: Điểm = ""
EXP: 1. Hệ thống không cho phép chốt kết quả.
 2. Hiển thị thông báo còn mục tiêu chưa được chấm điểm.

## TC-12-04-01-001 | Thêm mục tiêu và cập nhật tiến độ mục tiêu
COND: 1. Đăng nhập bằng tài khoản Người có quyền đánh giá có quyền phù hợp.
2. Có phiếu đánh giá đang cho phép sửa mục tiêu.
STEPS: 1. Thêm mục tiêu.
2. Cập nhật tiến độ.
3. Mở lại phiếu.
DATA: - NV001
- mục tiêu Hoàn thành 10 task
- tiến độ 60%
EXP: 1. Mục tiêu và tiến độ được lưu đúng.
2. Không đổi mục tiêu của nhân viên khác.

## TC-12-05-01-001 | Nhân viên nhập và gửi kết quả tự đánh giá
COND: 1. Đăng nhập bằng tài khoản Người có quyền đánh giá có quyền phù hợp.
2. NV001 có phiếu trong kỳ hoạt động, đến bước tự đánh giá.
STEPS: 1. Nhập điểm và nhận xét.
2. Gửi tự đánh giá.
3. Xem trạng thái.
DATA: - NV001
- điểm tự đánh giá 80/100
- nhận xét fixture
EXP: 1. Kết quả được lưu và chuyển bước theo luồng đánh giá.

## TC-12-06-01-001 | Quản lý nhập và gửi điểm đánh giá của nhân viên
COND: 1. Đăng nhập bằng tài khoản Người có quyền đánh giá có quyền phù hợp.
2. Quản lý A được phân công đánh giá NV001, phiếu đủ điều kiện.
STEPS: 1. Đăng nhập quản lý A.
2. Nhập đánh giá.
3. Gửi.
4. Xem trạng thái.
DATA: - Điểm 90/100
- nhận xét Đạt mục tiêu
EXP: 1. Điểm quản lý và nhận xét được lưu đúng phiếu, chuyển bước tương ứng.

## TC-13-01-01-001 | Mô phỏng lộ trình không làm đổi hồ sơ: Chạy mô phỏng lộ trình/kế nhiệm → trả kết quả; hồ sơ chức danh thực tế chỉ đổi sau quy trình áp dụng được duyệt.
COND: 1. Đăng nhập bằng tài khoản nhân viên đã có hồ sơ và chức danh hiện tại. 2. Trong danh mục chức danh có sẵn vị trí mục tiêu để lựa chọn. 3. Có thể xem hồ sơ nhân viên trước và sau khi mô phỏng để đối chiếu chức danh.
STEPS: 1. Mở hồ sơ cá nhân và ghi nhận chức danh hiện tại. 2. Truy cập chức năng phát triển nghề nghiệp, xem các lộ trình có thể tham khảo. 3. Chọn chức danh mong muốn, thực hiện mô phỏng lộ trình phát triển. 4. Xem kết quả để kiểm tra chức danh hiện tại, chức danh mục tiêu và các bước phát triển được đề xuất. 5. Lưu lộ trình với một tên dễ nhận biết, sau đó mở danh sách và xem lại nội dung đã lưu. 6. Đăng nhập bằng tài khoản nhân viên khác và thử mở lộ trình riêng của người vừa tạo. 7. Quay lại hồ sơ ban đầu để kiểm tra chức danh thực tế có thay đổi hay không.
DATA: - Nhân viên: NV0001, đã có chức danh hiện tại trong hồ sơ. - Chức danh mong muốn: Senior Developer. - Tên lộ trình lưu: Mục tiêu Senior Developer 2028.
EXP: 1. Kết quả mô phỏng thể hiện đúng chức danh hiện tại, chức danh mong muốn và các bước phát triển tương ứng. 2. Lộ trình sau khi lưu xuất hiện trong danh sách và có thể mở lại với nội dung chính xác. 3. Nhân viên khác không được xem lộ trình riêng không thuộc quyền truy cập của mình. 4. Chức danh thực tế của nhân viên không thay đổi sau khi mô phỏng hoặc lưu lộ trình; không tự phát sinh việc bổ nhiệm hay điều chuyển.

## TC-13-03-01-001 | Tạo kế hoạch kế nhiệm cho vị trí mục tiêu
COND: 1. Đăng nhập bằng tài khoản HR hoặc người có quyền phát triển nghề nghiệp có quyền phù hợp.
2. Có vị trí mục tiêu và quyền lập kế hoạch kế nhiệm.
STEPS: 1. Tạo kế hoạch.
2. Chọn vị trí mục tiêu.
3. Lưu và xem lại.
DATA: - PLAN_QA
- vị trí Trưởng nhóm QA
- kỳ 2027
EXP: 1. Kế hoạch gắn đúng vị trí và thời hạn.

## TC-13-03-02-001 | Đề xuất ứng viên kế nhiệm và lựa chọn ứng viên phù hợp
COND: 1. Đăng nhập bằng tài khoản HR hoặc người có quyền phát triển nghề nghiệp có quyền phù hợp.
2. Có kế hoạch PLAN_QA và các hồ sơ ứng viên nội bộ phù hợp.
STEPS: 1. Xem đề xuất.
2. Đối chiếu hồ sơ.
3. Thêm NV001 vào kế hoạch.
DATA: - NV001 và NV002 có năng lực fixture khác nhau
EXP: 1. Ứng viên được lưu đúng kế hoạch.
2. Đề xuất không tự bổ nhiệm nhân viên.

## TC-13-05-01-001 | Bổ sung nhân viên vào kho nhân tài
COND: 1. Đăng nhập bằng tài khoản HR hoặc người có quyền phát triển nghề nghiệp có quyền phù hợp.
2. NV001 có hồ sơ đánh giá và HR có quyền quản lý kho nhân tài.
STEPS: 1. Bổ sung NV001 vào kho.
2. Chọn nhãn phù hợp.
3. Kiểm tra danh sách.
DATA: - NV001
- nhãn Tiềm năng cao
EXP: 1. NV001 được thêm đúng một lần với nhãn đã chọn.

## TC-13-06-01-001 | Phân loại 9-Box theo TalentTag
COND: Có 4 nhân viên mang 4 tag và bản ghi không có tag nếu fixture cho phép.
STEPS: Mở ma trận, đối chiếu ô và số lượng.
DATA: HIPO; KEY_TALENT; LEADERSHIP_POTENTIAL; TECH_EXPERT; null
EXP: HIPO→FUTURE_STAR; KEY_TALENT và LEADERSHIP_POTENTIAL→STAR; TECH_EXPERT→HIGH_PERFORMER; null→CORE_PLAYER.

## TC-14-01-01-001 | Tạo quyết định khen thưởng và kiểm tra dữ liệu
COND: 1. Đã đăng nhập bằng tài khoản HR/Admin.
 2. Đang mở hộp thoại "Lập quyết định khen thưởng".
STEPS: 1. Bỏ trống nhân viên, tiêu đề, lý do và bấm "Lưu".
 2. Chọn hình thức "Thưởng tiền", nhập số tiền bằng 0 hoặc số âm rồi bấm "Lưu".
 3. Nhập đầy đủ thông tin hợp lệ với số tiền lớn hơn 0 rồi bấm "Lưu".
DATA: - Lần 1: Nhân viên = "", Tiêu đề = "", Lý do = ""
 - Lần 2: Hình thức = "Thưởng tiền", Số tiền = "0"
 - Lần 3: Nhân viên = "NV001", Hình thức = "Thưởng tiền", Tiêu đề = "Thưởng hoàn thành dự án", Số tiền = "5000000"
EXP: 1. Lần 1-2: Hệ thống không cho lưu và hiển thị thông báo yêu cầu nhập đủ trường bắt buộc / số tiền thưởng phải lớn hơn 0.
 2. Lần 3: Lưu thành công, hiển thị thông báo và quyết định mới xuất hiện trên danh sách.

## TC-14-01-01-002 | Kiểm tra tiền thưởng theo loại quyết định
COND: Có nhân viên và quyền tạo quyết định.
STEPS: Tạo MONETARY_BONUS amount=0; loại không tiền với amount>0.
DATA: 0 đồng; 1 triệu đồng
EXP: INVALID_REWARD_AMOUNT và REWARD_AMOUNT_NOT_ALLOWED tương ứng.

## TC-14-01-02-001 | Chặn sửa hoặc xóa quyết định đã đưa vào lương
COND: Có quyết định reward đã push vào bảng lương.
STEPS: Gọi update và delete.
DATA: reward đã push
EXP: REWARD_ALREADY_PUSHED_TO_PAYROLL; quyết định và lương không đổi.

## TC-14-02-01-001 | Kiểm tra thủ tục bắt buộc và hình thức kỷ luật
COND: 1. Đã đăng nhập bằng tài khoản có quyền ban hành kỷ luật.
 2. Có hồ sơ kỷ luật ở trạng thái "Nháp" chưa đính kèm bằng chứng và chưa có thông tin cuộc họp.
STEPS: 1. Mở hồ sơ chưa đủ bằng chứng/cuộc họp và thử bấm "Ban hành quyết định".
 2. Bổ sung đủ bằng chứng và cuộc họp, chọn hình thức "Kéo dài thời hạn nâng lương" với số tháng lớn hơn 6 rồi bấm "Xác nhận".
 3. Thử chọn hình thức "Sa thải" để ban hành trực tiếp.
DATA: - Lần 1: Bằng chứng = "", Ngày họp = ""
 - Lần 2: Hình thức = "Kéo dài nâng lương", Số tháng = "8"
 - Lần 3: Hình thức = "Sa thải"
EXP: 1. Lần 1: Hệ thống từ chối ban hành và thông báo hồ sơ chưa đủ thủ tục bắt buộc.
 2. Lần 2: Hệ thống báo lỗi số tháng kéo dài nâng lương chỉ được từ 1 đến 6 tháng.
 3. Lần 3: Hệ thống không cho ban hành trực tiếp mà yêu cầu trình qua quy trình phê duyệt sa thải.

## TC-14-02-02-001 | Tạo hồ sơ kỷ luật gắn đúng nhân viên và sự việc
COND: 1. Đăng nhập bằng tài khoản HR hoặc người có thẩm quyền có quyền phù hợp.
2. HR có quyền lập hồ sơ kỷ luật.
3. NV001 tồn tại.
STEPS: 1. Tạo hồ sơ.
2. Nhập sự việc và nhân viên.
3. Lưu.
DATA: - NV001
- sự việc Đi muộn nhiều lần
- ngày sự việc 10/12/2026
EXP: 1. Hồ sơ lưu đúng nhân viên, nội dung và trạng thái ban đầu.

## TC-14-02-03-001 | Bổ sung bằng chứng và thành phần xử lý kỷ luật
COND: 1. Đăng nhập bằng tài khoản HR hoặc người có thẩm quyền có quyền phù hợp.
2. Có hồ sơ kỷ luật KL001 chưa ban hành.
STEPS: 1. Bổ sung tệp bằng chứng.
2. Thêm thành phần tham gia.
3. Mở lại hồ sơ.
DATA: - Biên bản QA.pdf
- người tham gia A/B
EXP: 1. Bằng chứng và thành phần được lưu đúng KL001.
2. Không lẫn hồ sơ khác.

## TC-14-03-01-001 | Phê duyệt quyết định và lưu vết
COND: 1. Có tài khoản Nhân viên thường (không có quyền phê duyệt/ban hành kỷ luật) và tài khoản HR/Lãnh đạo có quyền phê duyệt.
 2. Có một hồ sơ kỷ luật đang ở trạng thái "Nháp" đã có đủ bằng chứng, thành phần tham dự và biên bản họp.
STEPS: 1. Đăng nhập bằng tài khoản Nhân viên thường, mở màn hình "Kỷ luật lao động" và kiểm tra thao tác ban hành quyết định.
 2. Đăng nhập bằng tài khoản có quyền ban hành, mở chi tiết hồ sơ kỷ luật đó, bấm "Ban hành quyết định", chọn hình thức, nhập người ký và bấm "Xác nhận".
 3. Sau khi hồ sơ chuyển sang trạng thái "Đã ban hành", thử bấm ban hành lại lần nữa.
 4. Mở màn hình "Nhật ký kiểm toán" để kiểm tra lịch sử thao tác vừa thực hiện.
DATA: - Nhân viên vi phạm = "NV002 - Lê Văn C"
 - Hình thức kỷ luật = "Khiển trách"
 - Căn cứ nội quy = "Điều 12 Nội quy lao động"
 - Người ban hành = "GD001 - Phạm Văn D"
EXP: 1. Tài khoản không có quyền không thấy nút hoặc bị từ chối khi thao tác ban hành.
 2. Tài khoản có quyền ban hành thành công, hồ sơ chuyển trạng thái "Đã ban hành" và không thể ban hành lại lần thứ 2.
 3. Nội dung quyết định, người thực hiện và thời điểm xử lý được ghi nhận đầy đủ trong nhật ký kiểm toán.

## TC-14-05-01-001 | Phân công người xử lý khiếu nại
COND: 1. Đăng nhập bằng tài khoản HR hoặc người có thẩm quyền có quyền phù hợp.
2. Có khiếu nại KN001 chưa phân công và người xử lý A.
STEPS: 1. Phân công A.
2. Kiểm tra trạng thái và quyền xử lý.
DATA: - KN001
- A
EXP: 1. KN001 có đúng người phụ trách.
2. Hiển thị cho A.

## TC-14-05-02-001 | Điều tra, giải quyết và đóng khiếu nại theo đúng trạng thái
COND: 1. Đăng nhập bằng tài khoản HR hoặc người có thẩm quyền có quyền phù hợp.
2. KN001 đã phân công, A có quyền xử lý.
STEPS: 1. Bắt đầu điều tra.
2. Ghi kết quả.
3. Giải quyết và đóng.
4. Xem lịch sử.
DATA: - KN001
- kết luận Đã xác minh
- kết quả Giải quyết
EXP: 1. Trạng thái chuyển đúng thứ tự.
2. Nội dung và lịch sử xử lý được lưu.

## TC-17-01-01-001 | Tạo đơn xin thôi việc khi bỏ trống trường bắt buộc
COND: 1. Đã đăng nhập bằng tài khoản HR/Admin.
 2. Đang mở hộp thoại "Tạo hồ sơ thôi việc".
STEPS: 1. Không chọn nhân viên và để trống ngày làm việc cuối cùng.
 2. Bấm nút "Lưu / Tạo hồ sơ".
DATA: - Nhân viên = ""
 - Lý do nghỉ việc = ""
 - Ngày nghỉ dự kiến = ""
EXP: 1. Hệ thống không tạo hồ sơ.
 2. Hiển thị thông báo lỗi màu đỏ ngay dưới các trường bắt buộc chưa nhập.

## TC-17-01-01-002 | Chặn tạo trùng hồ sơ thôi việc đang xử lý
COND: 1. Nhân viên NV001 đã có một hồ sơ thôi việc ở trạng thái "Chờ duyệt" hoặc "Đang bàn giao".
 2. Đang mở hộp thoại "Tạo hồ sơ thôi việc".
STEPS: 1. Chọn lại nhân viên NV001.
 2. Nhập đầy đủ lý do và ngày nghỉ hợp lệ.
 3. Bấm nút "Lưu / Tạo hồ sơ".
DATA: - Nhân viên = "NV001"
 - Lý do = "Chuyển công tác"
 - Ngày làm việc cuối cùng = "15/12/2026"
EXP: 1. Hệ thống từ chối tạo mới và hiển thị thông báo nhân viên này đang có hồ sơ thôi việc chưa hoàn tất.

## TC-17-01-01-003 | Tạo đơn xin thôi việc tự nguyện hợp lệ
COND: 1. Đăng nhập bằng tài khoản HR hoặc người có quyền xử lý thôi việc có quyền phù hợp.
2. NV001 đang làm việc, chưa có hồ sơ thôi việc đang xử lý.
STEPS: 1. Tạo đơn xin thôi việc.
2. Gửi theo luồng.
3. Kiểm tra hồ sơ.
DATA: - NV001
- ngày nghỉ dự kiến 31/01/2027
- lý do cá nhân
EXP: 1. Đơn tạo thành công, đúng nhân viên/ngày/lý do và trạng thái xử lý.

## TC-17-02-01-001 | Phê duyệt đơn xin thôi việc
COND: 1. Đăng nhập bằng tài khoản HR hoặc người có quyền xử lý thôi việc có quyền phù hợp.
2. Đơn TV001 đang chờ duyệt, người duyệt hợp lệ.
STEPS: 1. Phê duyệt.
2. Kiểm tra trạng thái và bước bàn giao.
DATA: - TV001
- nhận xét Đồng ý
EXP: 1. Đơn được phê duyệt.
2. Phát sinh bước tiếp theo theo luồng.

## TC-17-02-01-002 | Từ chối đơn xin thôi việc và kiểm tra trạng thái
COND: 1. Đăng nhập bằng tài khoản HR hoặc người có quyền xử lý thôi việc có quyền phù hợp.
2. TV002 đang chờ duyệt, người duyệt hợp lệ.
STEPS: 1. Từ chối đơn.
2. Xem lại hồ sơ và trạng thái nhân viên.
DATA: - TV002
- lý do Cần bổ sung thông tin
EXP: 1. Đơn bị từ chối, lý do lưu.
2. Không tự hoàn tất thôi việc.

## TC-17-02-01-003 | Giải phóng ghế cố định và hủy đặt bàn tương lai khi duyệt thôi việc
COND: Nhân viên có đơn thôi việc, một ghế cố định và booking CONFIRMED từ hôm nay trở đi.
STEPS: Duyệt đơn; xem seat assignment và booking.
DATA: Ghế chưa released; booking hôm nay/tương lai
EXP: Ghi releasedAt cho ghế; chuyển booking phù hợp sang CANCELLED.

## TC-17-03-01-001 | Tạo hồ sơ chấm dứt hợp đồng hợp lệ
COND: 1. Đăng nhập bằng tài khoản HR hoặc người có quyền xử lý thôi việc có quyền phù hợp.
2. HR có thẩm quyền lập hồ sơ chấm dứt.
3. Hợp đồng NV001 tồn tại.
STEPS: 1. Tạo hồ sơ chấm dứt.
2. Kiểm tra liên kết hợp đồng và ngày hiệu lực.
DATA: - NV001
- hợp đồng HD001
- ngày dự kiến 31/01/2027
- lý do fixture
EXP: 1. Hồ sơ lưu đúng nhân viên/hợp đồng.
2. Chưa chấm dứt trước bước áp dụng.

## TC-17-05-01-001 | Thu hồi tài sản khi thôi việc và đối chiếu checklist bàn giao
COND: 1. Đăng nhập bằng tài khoản HR hoặc người có quyền xử lý thôi việc có quyền phù hợp.
2. TV001 đã đến bàn giao.
3. NV001 đang giữ TS001.
STEPS: 1. Thực hiện thu hồi tài sản theo luồng thôi việc.
2. Xem danh sách tài sản và checklist.
DATA: - TV001
- TS001
- tình trạng trả Tốt
EXP: 1. TS001 không còn được cấp cho NV001.
2. Checklist phản ánh thu hồi đúng.

## TC-17-06-01-001 | Ghi nhận kết quả phỏng vấn nghỉ việc
COND: 1. Đăng nhập bằng tài khoản HR hoặc người có quyền xử lý thôi việc có quyền phù hợp.
2. Có hồ sơ thôi việc đang xử lý và quyền phỏng vấn nghỉ việc.
STEPS: 1. Nhập kết quả phỏng vấn nghỉ việc.
2. Lưu.
3. Mở lại.
DATA: - TV001
- lý do Chuyển định hướng
- nhận xét fixture
EXP: 1. Kết quả phỏng vấn gắn đúng TV001, nội dung được bảo toàn.

## TC-17-08-01-001 | Hoàn tất checklist thôi việc
COND: 1. Đã đăng nhập bằng tài khoản HR/Admin.
 2. Đang ở màn hình "Quản lý thôi việc", có một hồ sơ thôi việc của nhân viên ở trạng thái "Đang bàn giao" với 5 hạng mục (Công việc, Tài sản, Hệ thống IT, Tài chính, Giấy tờ).
STEPS: 1. Mở chi tiết hồ sơ thôi việc, để hạng mục "Tài sản" ở trạng thái "Chờ xử lý" (4 hạng mục còn lại đã xác nhận hoàn tất).
 2. Bấm nút "Hoàn tất thôi việc".
 3. Sau đó, cập nhật hạng mục "Tài sản" sang "Đã bàn giao / Hoàn tất".
 4. Bấm lại nút "Hoàn tất thôi việc" và xác nhận.
DATA: - Nhân viên = "NV001 - Nguyễn Văn A"
 - Lần 1: Tài sản = "Chờ xử lý", 4 mục khác = "Hoàn tất"
 - Lần 2: Tất cả 5/5 mục = "Hoàn tất"
EXP: 1. Lần 1: Hệ thống không cho phép hoàn tất, hiển thị cảnh báo còn hạng mục bàn giao/thu hồi tài sản chưa xong.
 2. Lần 2: Hoàn tất thành công, hồ sơ chuyển trạng thái "Đã hoàn tất", trạng thái nhân viên cập nhật "Đã nghỉ việc" và tài khoản đăng nhập của nhân viên bị khóa.

## TC-17-08-01-002 | Chặn hoàn tất khi chưa đủ điều kiện bàn giao
COND: Có hồ sơ chưa đủ điều kiện theo getSummary.
STEPS: Gọi completeOffboarding; kiểm tra trạng thái và tài khoản.
DATA: canComplete=false
EXP: CANNOT_COMPLETE_OFFBOARDING; không chuyển COMPLETED hoặc khóa tài khoản.

## TC-17-08-01-003 | Hoàn tất lặp lại không tạo lịch sử thôi việc trùng
COND: Hồ sơ đã COMPLETED, nhân viên đã có lịch sử RESIGNED/TERMINATED.
STEPS: Gọi complete lần hai; đối chiếu số bản ghi lịch sử.
DATA: Request COMPLETED
EXP: Trả lại hồ sơ đã hoàn tất; không tạo lịch sử mới.
