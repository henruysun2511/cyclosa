## TC-07-01-01-001 | Tạo và tra cứu hợp đồng: Tạo hợp đồng hợp lệ có thời hạn/ngày hiệu lực → lưu đúng nhân viên; ngày hoặc dữ liệu không hợp lệ bị từ chối.
COND: 1. Đăng nhập bằng tài khoản nhân sự được phép lập và xem hợp đồng. 2. Chuẩn bị hồ sơ nhân viên cùng thông tin công ty, người đại diện, chức danh, phòng ban và chi nhánh hợp lệ. 3. Chuẩn bị thông tin một hợp đồng xác định thời hạn, gồm ngày bắt đầu, ngày kết thúc và mức lương.
STEPS: 1. Mở chức năng Hợp đồng lao động và nhập đầy đủ thông tin của hợp đồng mới. 2. Lưu hợp đồng, ghi nhận mã hợp đồng được hệ thống cấp. 3. Mở lại hợp đồng vừa lập hoặc tìm trong danh sách hợp đồng của nhân viên để kiểm tra thông tin. 4. Thử lập hợp đồng khi lần lượt bỏ trống một số thông tin bắt buộc như nhân viên, loại hợp đồng, ngày bắt đầu, nơi làm việc hoặc mức lương. 5. Thử lập hợp đồng có ngày kết thúc sớm hơn ngày bắt đầu. 6. Thử thêm trường hợp ngày kết thúc trùng ngày bắt đầu, sau đó thực hiện bước kiểm tra tính phù hợp và trình duyệt hợp đồng.
DATA: - Nhân viên: NV0001 – Nguyễn Văn An. - Đơn vị sử dụng lao động: Công ty CYCLOSA. - Loại hợp đồng: Có thời hạn. - Nơi làm việc: Văn phòng Hà Nội. - Thời gian làm việc: 08:00–17:30, từ thứ Hai đến thứ Sáu. - Mức lương: 20.000.000 VNĐ. - Ngày bắt đầu: 10/12/2026; ngày kết thúc: 09/12/2027. - Trường hợp không hợp lệ: bỏ trống thông tin bắt buộc; ngày kết thúc trước hoặc trùng ngày bắt đầu.
EXP: 1. Hợp đồng hợp lệ được lưu thành công, có mã hợp đồng riêng, gắn đúng với nhân viên và ở trạng thái “Bản nháp”. 2. Khi mở lại hợp đồng, các thông tin đã nhập được hiển thị đầy đủ và chính xác. 3. Nếu thiếu thông tin bắt buộc, hệ thống thông báo nội dung cần bổ sung và không tạo hợp đồng mới. 4. Nếu ngày kết thúc sớm hơn ngày bắt đầu, hệ thống từ chối lưu hợp đồng. 5. Nếu hai mốc ngày trùng nhau, hợp đồng có thể được lưu ở dạng bản nháp nhưng phải bị đánh dấu không phù hợp ở bước kiểm tra và không được trình duyệt.

## TC-07-01-02-001 | Cập nhật hợp đồng ở trạng thái cho phép
COND: 1. Đăng nhập bằng tài khoản HR hoặc người ký được phân quyền có quyền phù hợp.
2. Có hợp đồng bản nháp HD001 và HR có quyền sửa.
STEPS: 1. Sửa thông tin hợp đồng.
2. Lưu.
3. Mở lại và đối chiếu phiên bản.
DATA: - HD001
- mức lương 21 triệu
- nơi làm việc Hà Nội
EXP: 1. Thông tin được cập nhật đúng, liên kết nhân viên giữ nguyên.

## TC-07-02-01-001 | Tạo mẫu và công bố phiên bản mẫu hợp đồng
COND: 1. Đăng nhập bằng tài khoản HR hoặc người ký được phân quyền có quyền phù hợp.
2. HR có quyền quản lý mẫu hợp đồng.
STEPS: 1. Tạo mẫu.
2. Tạo phiên bản.
3. Công bố.
4. Kiểm tra phiên bản khả dụng.
DATA: - Mẫu HD_QA
- nội dung có biến tên nhân viên và mức lương
EXP: 1. Mẫu và phiên bản được lưu.
2. Bản công bố được sử dụng cho hợp đồng mới.

## TC-07-02-01-002 | Chặn công bố phiên bản thuộc mẫu khác
COND: Template A và B; version V thuộc B.
STEPS: Gọi publishVersion với A và V.
DATA: A; V của B
EXP: CONTRACT_TEMPLATE_NOT_FOUND; không công bố sai mẫu.

## TC-07-02-02-001 | Sinh nội dung hợp đồng từ mẫu và dữ liệu nhân viên
COND: 1. Đăng nhập bằng tài khoản HR hoặc người ký được phân quyền có quyền phù hợp.
2. Có mẫu đã công bố và hồ sơ NV001 đầy đủ.
STEPS: 1. Chọn mẫu và nhân viên.
2. Sinh/xem trước hợp đồng.
3. Đối chiếu biến.
DATA: - NV001
- tên fixture
- lương 20 triệu
- mẫu HD_QA
EXP: 1. Nội dung điền đúng dữ liệu nhân viên, không còn biến chưa thay thế đối với trường có dữ liệu.

## TC-07-03-01-001 | Kiểm tra hợp đồng đáp ứng quy tắc tuân thủ
COND: 1. Đăng nhập bằng tài khoản HR hoặc người ký được phân quyền có quyền phù hợp.
2. Có hợp đồng nháp với dữ liệu đáp ứng bộ quy tắc hiện hành.
STEPS: 1. Chạy kiểm tra tuân thủ.
2. Xem kết quả từng điều kiện.
DATA: - HD001
- bắt đầu 01/01/2027
- kết thúc 31/12/2027
- các trường bắt buộc đủ
EXP: 1. Không báo vi phạm đối với dữ liệu thỏa mãn bộ quy tắc đang áp dụng.

## TC-07-03-01-002 | Kiểm tra cảnh báo khi hợp đồng vi phạm điều kiện tuân thủ
COND: 1. Đăng nhập bằng tài khoản HR hoặc người ký được phân quyền có quyền phù hợp.
2. Có hợp đồng nháp có điều kiện không hợp lệ.
STEPS: 1. Chạy kiểm tra tuân thủ.
2. Thử trình duyệt.
3. Xem lỗi.
DATA: - HD002
- ngày bắt đầu và kết thúc trùng nhau
EXP: 1. Phát hiện điều kiện không phù hợp.
2. Không trình duyệt được khi vi phạm điều kiện bắt buộc.

## TC-07-03-01-003 | Kiểm tra ngày kết thúc và giới hạn thời hạn theo loại hợp đồng
COND: Có hợp đồng nháp và quyền compliance-check.
STEPS: Kiểm tra INDEFINITE có ngày kết thúc; FIXED_TERM không có ngày kết thúc; FIXED_TERM trên 36 tháng.
DATA: 3 hợp đồng tương ứng
EXP: Mỗi trường hợp có violation, compliant=false theo code.

## TC-07-04-01-001 | Trình duyệt hợp đồng hợp lệ
COND: 1. Đăng nhập bằng tài khoản HR hoặc người ký được phân quyền có quyền phù hợp.
2. HD001 bản nháp, đã đạt kiểm tra tuân thủ và có luồng duyệt.
STEPS: 1. Trình duyệt.
2. Kiểm tra trạng thái và hộp thư người duyệt.
DATA: - HD001
- người duyệt A
EXP: 1. Hợp đồng chuyển vào luồng duyệt, đúng người xử lý.

## TC-07-04-02-001 | Ký hợp đồng bằng OTP hợp lệ
COND: 1. Đăng nhập bằng tài khoản HR hoặc người ký được phân quyền có quyền phù hợp.
2. HD001 đã đủ điều kiện ký.
3. Người ký đúng thẩm quyền.
4. Email nhận OTP hoạt động.
STEPS: 1. Yêu cầu OTP.
2. Nhận mã.
3. Nhập và xác nhận ký.
4. Kiểm tra người ký và trạng thái.
DATA: - HD001
- OTP thực tế còn hạn
EXP: 1. Ký thành công, ghi nhận người ký/thời điểm và bằng chứng.
2. Trạng thái theo số chữ ký còn lại.

## TC-07-04-02-002 | Từ chối ký khi OTP không hợp lệ
COND: 1. Đăng nhập bằng tài khoản HR hoặc người ký được phân quyền có quyền phù hợp.
2. HD002 đang chờ chữ ký và đã yêu cầu OTP.
STEPS: 1. Nhập OTP sai.
2. Xác nhận ký.
3. Tải lại trạng thái.
DATA: - HD002
- OTP sai khác mã thực tế
EXP: 1. Từ chối ký, không ghi nhận chữ ký hoặc thay đổi nội dung hợp đồng.

## TC-07-04-02-003 | Chặn ký sai thứ tự người ký
COND: Người ký thứ nhất PENDING; người ký thứ hai có OTP hợp lệ.
STEPS: Gọi ký cho người thứ hai trước.
DATA: Signing order 1, 2
EXP: INVALID_SIGNING_ORDER; người ký thứ hai vẫn PENDING.

## TC-07-04-03-001 | Từ chối ký và đưa hợp đồng về DRAFT
COND: Có người ký thuộc phiên bản hợp đồng đang chờ ký.
STEPS: 1. Người ký từ chối.
2. Đọc trạng thái người ký và hợp đồng.
DATA: Signer PENDING; lý do từ chối
EXP: Signer DECLINED; hợp đồng hoặc phụ lục tương ứng về DRAFT.

## TC-07-05-01-001 | Xác minh phiên bản hợp đồng đã ký
COND: 1. Đăng nhập bằng tài khoản HR hoặc người ký được phân quyền có quyền phù hợp.
2. Có hợp đồng đã ký cùng bản nội dung lưu trữ.
STEPS: 1. Chạy xác minh toàn vẹn.
2. Đối chiếu bằng chứng và phiên bản.
DATA: - HD001
- phiên bản đã ký
EXP: 1. Kết quả xác minh hợp lệ cho nội dung không bị thay đổi.

## TC-07-05-01-002 | Kiểm chứng khả năng phát hiện tệp hợp đồng bị sửa đổi
COND: Bản hợp đồng đã phát hành, có hash lưu; môi trường QA cho phép thay nội dung tệp.
STEPS: 1. Ghi hash gốc.
2. Thay nội dung tệp thử nghiệm nhưng giữ hash đã lưu.
3. Gọi verifyIntegrity và đối chiếu hash tính độc lập.
DATA: Một tệp gốc, một tệp đổi 1 ký tự
EXP: Tệp khác hash phải bị xác định không toàn vẹn; không được báo hợp lệ.

## TC-07-06-01-001 | Tạo phụ lục cho hợp đồng và kiểm tra liên kết
COND: 1. Đăng nhập bằng tài khoản HR hoặc người ký được phân quyền có quyền phù hợp.
2. Có hợp đồng đang hiệu lực HD001.
STEPS: 1. Tạo phụ lục.
2. Chọn hợp đồng gốc.
3. Lưu và mở lại.
DATA: - Phụ lục PL001
- nội dung điều chỉnh phụ cấp
- ngày hiệu lực 01/02/2027
EXP: 1. Phụ lục liên kết đúng hợp đồng, nội dung/ngày hiệu lực chính xác.

## TC-07-06-01-002 | Trình duyệt và ký phụ lục hợp đồng
COND: 1. Đăng nhập bằng tài khoản HR hoặc người ký được phân quyền có quyền phù hợp.
2. PL001 bản nháp đủ điều kiện trình duyệt/ký.
STEPS: 1. Trình duyệt.
2. Thực hiện phê duyệt theo luồng.
3. Gửi ký và ký hợp lệ.
DATA: - PL001
- người duyệt và người ký fixture
EXP: 1. Trạng thái phụ lục tiến triển đúng luồng.
2. Nội dung và hợp đồng gốc không bị thay đổi trái phép.

## TC-07-07-01-001 | Gia hạn hợp đồng và kiểm tra ngày hiệu lực
COND: 1. Đăng nhập bằng tài khoản HR hoặc người ký được phân quyền có quyền phù hợp.
2. HD001 sắp hết hạn, đủ điều kiện gia hạn.
STEPS: 1. Thực hiện gia hạn.
2. Kiểm tra hợp đồng mới/phiên bản liên quan.
DATA: - HD001
- thời hạn mới 01/01/2028–31/12/2028
EXP: 1. Thời hạn mới đúng, lưu được liên kết với hợp đồng trước và không ghi đè lịch sử.

## TC-07-01-01-002 | Từ chối ngày hợp đồng không hợp lệ
COND: Có nhân viên thử nghiệm
STEPS: Tạo hợp đồng với ngày kết thúc trước ngày bắt đầu
DATA: Ngày kết thúc trước ngày hiệu lực
EXP: Từ chối; không tạo hợp đồng

## TC-07-01-01-003 | Tra cứu hợp đồng đã tạo
COND: Có hợp đồng thử nghiệm
STEPS: Tra cứu và đối chiếu nhân viên, thời hạn, trạng thái
DATA: Mã hợp đồng thử nghiệm
EXP: Thông tin khớp dữ liệu nguồn

## TC-18-01-01-001 | Tải lên tài liệu không hợp lệ hoặc bỏ trống trường
COND: 1. Đã đăng nhập bằng tài khoản có quyền tạo tài liệu.
 2. Đang mở hộp thoại "Thêm tài liệu số hóa".
STEPS: 1. Để trống tiêu đề tài liệu, loại tài liệu và không chọn tệp đính kèm rồi bấm "Lưu".
 2. Thử tải lên tệp không phải định dạng cho phép hoặc độ phân giải quá thấp.
DATA: - Tiêu đề = ""
 - Loại tài liệu = ""
 - Tệp đính kèm = "" (lần 2: file .exe)
EXP: 1. Hệ thống không cho lưu khi thiếu trường bắt buộc và hiển thị thông báo nhắc nhập.
 2. Khi chọn tệp sai định dạng/không đạt chuẩn, hệ thống báo lỗi rõ ràng.

## TC-18-01-01-002 | Tải lên tài liệu hợp lệ và kiểm tra tệp nguồn
COND: 1. Đăng nhập bằng tài khoản Người có quyền quản lý tài liệu có quyền phù hợp.
2. HR có quyền tải tài liệu.
3. Có tệp hợp lệ và hồ sơ NV001.
STEPS: 1. Tải tệp.
2. Tạo tài liệu với metadata cần thiết.
3. Mở/tải lại nguồn.
DATA: - QA_CCCD.pdf (tệp giả lập)
- loại giấy tờ phù hợp
EXP: 1. Tệp nguồn đọc được, đúng loại và liên kết NV001.
2. Không bị thay đổi nội dung.

## TC-18-01-02-001 | Kiểm tra chất lượng bản scan không đạt yêu cầu
COND: 1. Đăng nhập bằng tài khoản Người có quyền quản lý tài liệu có quyền phù hợp.
2. Có dịch vụ kiểm tra chất lượng OCR và tệp scan thử nghiệm.
STEPS: 1. Tải bản scan.
2. Chạy kiểm tra chất lượng.
3. Xem cảnh báo.
DATA: - scan_mo.pdf
- ảnh mờ, thiếu góc
EXP: 1. Chất lượng không đạt được cảnh báo.
2. Không tự xác nhận tài liệu đạt chuẩn.

## TC-18-02-01-001 | Trích xuất dữ liệu từ tài liệu số hóa
COND: 1. Đăng nhập bằng tài khoản Người có quyền quản lý tài liệu có quyền phù hợp.
2. Có bản scan rõ nét với dữ liệu giả lập.
3. AI OCR hoạt động.
STEPS: 1. Chạy OCR.
2. Xem các trường trích xuất.
3. So với bản scan.
DATA: - scan_QA.pdf
- họ tên An QA
- số giấy tờ fixture
EXP: 1. Các trường đọc được khớp dữ liệu nguồn.
2. Trường không chắc chắn được thể hiện để rà soát.

## TC-18-02-02-001 | Rà soát, chỉnh sửa và xác nhận metadata tài liệu
COND: 1. Đăng nhập bằng tài khoản Người có quyền quản lý tài liệu có quyền phù hợp.
2. Có tài liệu đã OCR và một trường cần hiệu chỉnh.
STEPS: 1. Rà soát nguồn.
2. Sửa trường sai.
3. Xác nhận.
4. Mở lại metadata.
DATA: - DOC001
- họ tên OCR An Q → An QA
EXP: 1. Metadata chính thức phản ánh giá trị đã xác nhận.
2. Không ghi đè tệp nguồn.

## TC-18-03-02-001 | Tạo bộ hồ sơ và liên kết đúng nhân viên
COND: 1. Đăng nhập bằng tài khoản Người có quyền quản lý tài liệu có quyền phù hợp.
2. Có nhân viên NV001 và tài liệu DOC001 thuộc người này.
STEPS: 1. Tạo bộ hồ sơ.
2. Liên kết nhân viên và tài liệu.
3. Mở lại.
DATA: - Hồ sơ DOS_QA
- NV001
- DOC001
EXP: 1. Bộ hồ sơ có đúng NV001 và tài liệu được chọn.

## TC-18-03-03-001 | Ký số hóa và nộp lưu tài liệu
COND: 1. Đăng nhập bằng tài khoản Người có quyền quản lý tài liệu có quyền phù hợp.
2. DOC001 đã xác nhận metadata, đủ điều kiện ký/nộp lưu.
STEPS: 1. Thực hiện ký số hóa.
2. Nộp lưu.
3. Kiểm tra trạng thái và bằng chứng.
DATA: - DOC001
- người ký có quyền
EXP: 1. Tài liệu được ký và nộp lưu theo đúng quy trình, bằng chứng được lưu.

## TC-18-03-04-001 | Tạo phiên bản tài liệu mới và bảo toàn phiên bản cũ
COND: 1. Đăng nhập bằng tài khoản Người có quyền quản lý tài liệu có quyền phù hợp.
2. Có tài liệu DOC001 đã lưu và tệp phiên bản mới hợp lệ.
STEPS: 1. Tạo phiên bản mới theo nghiệp vụ.
2. Xem lịch sử phiên bản.
3. Đối chiếu tệp v1/v2.
DATA: - DOC001 v1
- tệp v2 có chỉnh sửa fixture
EXP: 1. Phiên bản mới được ghi nhận, phiên bản cũ và nguồn không mất.

## TC-18-04-01-001 | Áp dụng thời hạn lưu trữ và legal hold
COND: 1. Có tài liệu "Hồ sơ hết hạn 2021" đã quá thời hạn lưu trữ.
 2. Tài liệu này đang được bật trạng thái "Tạm giữ pháp lý" (Legal Hold).
STEPS: 1. Mở màn hình "Tiêu hủy tài liệu", bấm "Lập đề xuất tiêu hủy" và chọn tài liệu đang bị giữ pháp lý rồi bấm "Gửi đề xuất".
 2. Mở màn hình "Tạm giữ pháp lý", chọn lệnh giữ của tài liệu đó và bấm "Gỡ bỏ tạm giữ", nhập lý do gỡ.
 3. Quay lại "Tiêu hủy tài liệu", lập lại đề xuất cho tài liệu trên, thực hiện phê duyệt hội đồng và bấm "Thực thi tiêu hủy" kèm biên bản.
DATA: - Tài liệu = "Hồ sơ hết hạn 2021"
 - Lý do gỡ tạm giữ = "Đã kết thúc thanh tra"
 - Mã đề xuất = "TH-2026-02"
 - Tệp biên bản = "cert-02.pdf"
EXP: 1. Bước 1: Hệ thống chặn không cho đưa tài liệu đang giữ pháp lý vào đề xuất tiêu hủy và hiển thị thông báo cảnh báo.
 2. Bước 2-3: Sau khi gỡ tạm giữ, đề xuất được duyệt và thực thi thành công; tài liệu đổi trạng thái sang "Đã tiêu hủy", lưu ngày giờ hủy, biên bản đính kèm và ghi nhận vào nhật ký hoạt động.

## TC-18-04-02-001 | Thiết lập chính sách thời hạn lưu trữ và kiểm tra ngày hết hạn
COND: 1. Đăng nhập bằng tài khoản Người có quyền quản lý tài liệu có quyền phù hợp.
2. Có loại tài liệu và quyền cấu hình lưu trữ.
STEPS: 1. Tạo chính sách.
2. Áp dụng lên tài liệu thử.
3. Đối chiếu ngày hết hạn.
DATA: - POL_QA
- thời hạn 5 năm
- mốc tính 01/01/2027 theo chính sách
EXP: 1. Ngày hết hạn tính đúng theo mốc và thời hạn cấu hình.

## TC-18-04-03-001 | Thiết lập tạm giữ pháp lý cho tài liệu
COND: 1. Đăng nhập bằng tài khoản Người có quyền quản lý tài liệu có quyền phù hợp.
2. DOC001 thuộc hồ sơ đang được phép giữ pháp lý.
STEPS: 1. Thiết lập legal hold.
2. Mở hồ sơ và thử đưa vào đề xuất hủy.
DATA: - DOC001
- lý do Phục vụ kiểm tra
- người yêu cầu có quyền
EXP: 1. Lệnh giữ được lưu.
2. Tài liệu bị ngăn hủy trong thời gian giữ.

## TC-18-04-03-002 | Giải phóng tạm giữ pháp lý và kiểm tra trạng thái
COND: 1. Đăng nhập bằng tài khoản Người có quyền quản lý tài liệu có quyền phù hợp.
2. DOC001 đang có legal hold.
3. Người có thẩm quyền giải phóng.
STEPS: 1. Giải phóng lệnh giữ.
2. Xem trạng thái và nhật ký.
DATA: - HOLD001
- lý do Kết thúc kiểm tra
EXP: 1. Lệnh giữ hết hiệu lực, lịch sử vẫn còn.
2. Việc hủy vẫn phải đáp ứng điều kiện khác.

## TC-18-05-01-001 | Tạo đề xuất hủy tài liệu đủ điều kiện
COND: 1. Đăng nhập bằng tài khoản Người có quyền quản lý tài liệu có quyền phù hợp.
2. Có tài liệu hết hạn lưu trữ, không có legal hold, HR có quyền đề xuất.
STEPS: 1. Tạo đề xuất hủy.
2. Thêm DOC_EXPIRED.
3. Trình xử lý.
DATA: - DOC_EXPIRED
- ngày hết hạn đã qua
EXP: 1. Đề xuất lưu đúng tài liệu đủ điều kiện và trạng thái chờ xét.

## TC-18-05-02-001 | Ghi nhận biểu quyết của hội đồng xét hủy
COND: 1. Đăng nhập bằng tài khoản Người có quyền quản lý tài liệu có quyền phù hợp.
2. Có đề xuất hủy đang xét và thành viên hội đồng có quyền.
STEPS: 1. Mở đề xuất.
2. Ghi biểu quyết.
3. Kiểm tra tổng hợp và người biểu quyết.
DATA: - DEST001
- thành viên A
- biểu quyết Đồng ý
EXP: 1. Biểu quyết được ghi đúng thành viên và đề xuất.
2. Không tính lặp.

## TC-18-05-02-002 | Chặn thành viên đã biểu quyết bỏ phiếu lần hai
COND: Đề xuất COUNCIL_REVIEW; thành viên A đã biểu quyết.
STEPS: A gửi phiếu lần hai.
DATA: CouncilVote đã khác PENDING
EXP: COUNCIL_MEMBER_ALREADY_VOTED; giữ phiếu cũ.

## TC-18-05-02-003 | Chỉ kết luận khi đủ phiếu và đạt tỷ lệ yêu cầu
COND: 3 thành viên, requiredApprovalRatio=66,67%.
STEPS: Biểu quyết 2/3 APPROVE; trước phiếu cuối kiểm tra trạng thái; thử đề xuất thứ hai chỉ 1/3 APPROVE.
DATA: 2/3=66,67%; 1/3=33,33%
EXP: Chưa đủ phiếu: COUNCIL_REVIEW; đủ 2/3: APPROVED; đủ phiếu nhưng 1/3: REJECTED.

## TC-18-05-02-004 | Chặn người không thuộc hội đồng biểu quyết
COND: Có đề xuất COUNCIL_REVIEW, nhân viên X không thuộc hội đồng.
STEPS: X gửi phiếu biểu quyết.
DATA: X không có council membership
EXP: COUNCIL_MEMBER_NOT_FOUND; không thêm phiếu.

## TC-18-05-03-001 | Thực hiện hủy đề xuất đã đủ điều kiện
COND: 1. Đăng nhập bằng tài khoản Người có quyền quản lý tài liệu có quyền phù hợp.
2. DEST001 đã đủ điều kiện biểu quyết và không có lệnh giữ.
STEPS: 1. Thực hiện hủy trong môi trường test.
2. Kiểm tra trạng thái và biên bản/nhật ký.
DATA: - DEST001
- DOC_EXPIRED
EXP: 1. Hủy đúng tài liệu đã được duyệt.
2. Lưu bằng chứng/nhật ký theo quy trình.

## TC-18-05-03-002 | Chặn thực thi đề xuất tiêu hủy chưa APPROVED
COND: Có đề xuất ở COUNCIL_REVIEW hoặc REJECTED.
STEPS: Gọi thực thi tiêu hủy với từng đề xuất; kiểm tra trạng thái tài liệu.
DATA: COUNCIL_REVIEW; REJECTED
EXP: DESTRUCTION_NOT_APPROVED; đề xuất và tài liệu không đổi.

## TC-18-06-01-001 | Kiểm soát truy cập tài liệu
COND: 1. Tài liệu "Hợp đồng lao động 2026" thuộc Công ty A đang lưu trên hệ thống.
 2. Có tài khoản thuộc Công ty B (ngoài phạm vi) hoặc tài khoản nhân viên không có quyền xem kho tài liệu.
STEPS: 1. Đăng nhập bằng tài khoản Công ty B (hoặc tài khoản không có quyền xem tài liệu).
 2. Mở màn hình "Kho tài liệu số hóa" hoặc truy cập trực tiếp đường dẫn chi tiết/tải xuống của tài liệu thuộc Công ty A.
DATA: - Tài khoản thử nghiệm = "user_congty_B"
 - Tài liệu mục tiêu = "Hợp đồng lao động 2026 (thuộc Công ty A)"
EXP: 1. Hệ thống từ chối truy cập (hiển thị thông báo không có quyền hoặc không tìm thấy tài liệu).
 2. Không hiển thị bất kỳ nội dung, thông tin chi tiết hay đường dẫn tải file nào của tài liệu.

## TC-18-06-02-001 | Tạo yêu cầu xuất DIP và kiểm tra trạng thái xử lý
COND: Có hồ sơ/dossier thử nghiệm hợp lệ, người yêu cầu có quyền.
STEPS: Tạo yêu cầu xuất; xem danh sách yêu cầu của nhân viên; đối chiếu trạng thái và watermark.
DATA: Dossier QA; watermark mặc định hoặc chỉ định
EXP: Tạo yêu cầu xuất đúng hồ sơ; trạng thái READY theo code, watermark được ghi nhận.
