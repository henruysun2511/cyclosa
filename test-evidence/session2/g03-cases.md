## TC-05-01-01-001 | Tạo đề xuất tuyển dụng với nhu cầu và số lượng hợp lệ
COND: 1. Đăng nhập bằng tài khoản HR tuyển dụng có quyền phù hợp.
2. HR có quyền tạo đề xuất.
3. Phòng ban và chức danh đã tồn tại.
STEPS: 1. Mở đề xuất tuyển dụng.
2. Nhập nhu cầu.
3. Lưu và mở lại.
DATA: - Phòng Công nghệ
- QA Engineer
- số lượng 2
- lý do bổ sung nhân lực
EXP: 1. Đề xuất được lưu đúng phòng ban, vị trí, số lượng và trạng thái ban đầu.

## TC-05-01-02-001 | Trình duyệt và phê duyệt đề xuất tuyển dụng
COND: 1. Đăng nhập bằng tài khoản HR tuyển dụng có quyền phù hợp.
2. Có đề xuất nháp DXT001.
3. Quy trình và người duyệt đã cấu hình.
STEPS: 1. Trình duyệt.
2. Đăng nhập người duyệt A.
3. Phê duyệt.
4. Kiểm tra trạng thái.
DATA: - DXT001
- người duyệt A
- nhận xét Đồng ý
EXP: 1. Đề xuất chuyển qua luồng duyệt và đạt trạng thái đã duyệt đúng thẩm quyền.

## TC-05-01-02-002 | Từ chối đề xuất tuyển dụng và kiểm tra trạng thái
COND: 1. Đăng nhập bằng tài khoản HR tuyển dụng có quyền phù hợp.
2. DXT002 đang chờ duyệt, người duyệt được phân công.
STEPS: 1. Từ chối với lý do.
2. Xem lại đề xuất và lịch sử.
DATA: - DXT002
- lý do Chưa bố trí ngân sách
EXP: 1. Đề xuất bị từ chối, lưu lý do.
2. Không được coi là đã duyệt.

## TC-05-02-01-001 | Tạo vị trí tuyển dụng gắn với nhu cầu tuyển dụng
COND: 1. Đăng nhập bằng tài khoản HR tuyển dụng có quyền phù hợp.
2. Có đề xuất tuyển dụng đã duyệt DXT001.
STEPS: 1. Tạo vị trí từ nhu cầu đã duyệt.
2. Nhập thông tin tuyển.
3. Lưu.
DATA: - Vị trí QA Engineer
- 2 người
- DXT001
EXP: 1. Vị trí được tạo và liên kết đúng nhu cầu, số lượng và phòng ban.

## TC-05-02-02-001 | Đăng tin tuyển dụng hợp lệ
COND: 1. Đăng nhập bằng tài khoản HR tuyển dụng có quyền phù hợp.
2. Có vị trí JOB001 ở trạng thái cho phép đăng.
STEPS: 1. Mở vị trí.
2. Đăng tin.
3. Kiểm tra trạng thái và trang tuyển dụng.
DATA: - JOB001
- mô tả công việc
- hạn ứng tuyển 31/12/2026
EXP: 1. Tin chuyển trạng thái tuyển dụng và xuất hiện đúng nội dung trên kênh được công bố.

## TC-05-02-02-002 | Đóng tin tuyển dụng và kiểm tra việc tiếp nhận hồ sơ mới
COND: 1. Đăng nhập bằng tài khoản HR tuyển dụng có quyền phù hợp.
2. JOB001 đang mở.
3. Có ứng viên thử nghiệm chưa nộp.
STEPS: 1. Đóng tin.
2. Kiểm tra trạng thái.
3. Thử nộp hồ sơ mới vào vị trí.
DATA: - JOB001
- UV003
EXP: 1. Vị trí đóng, không nhận hồ sơ mới trái quy tắc.
2. Hồ sơ cũ vẫn lưu.

## TC-05-03-01-001 | Tiếp nhận hồ sơ ứng tuyển: Nộp hồ sơ cho vị trí đang tuyển → ứng viên gắn đúng vị trí và bắt đầu ở trạng thái hợp lệ.
COND: 1. Đăng nhập bằng tài khoản nhân sự hoặc tuyển dụng được phép tiếp nhận hồ sơ. 2. Chuẩn bị một vị trí đang tuyển và một ứng viên chưa nộp hồ sơ vào vị trí đó. 3. Chuẩn bị thêm một hồ sơ ứng tuyển đã tồn tại để thử nộp trùng, cùng một vị trí đã đóng để kiểm tra trường hợp không được tiếp nhận.
STEPS: 1. Mở mục Tuyển dụng và chọn Hồ sơ ứng tuyển. 2. Chọn vị trí đang tuyển cùng ứng viên chưa từng nộp hồ sơ vào vị trí này. 3. Nhập thông tin cần thiết và thực hiện tiếp nhận hồ sơ. 4. Mở lại hồ sơ vừa tạo, kiểm tra thông tin ứng viên, vị trí ứng tuyển và giai đoạn hiện tại. 5. Thử tiếp nhận lại hồ sơ của chính ứng viên đó vào cùng vị trí. 6. Chọn một vị trí đã đóng và thử tiếp nhận hồ sơ cho một ứng viên khác.
DATA: - Tài khoản nhân sự/tuyển dụng có quyền tiếp nhận hồ sơ. - Vị trí tuyển dụng: Senior Java Developer, đang mở. - Ứng viên: Nguyễn Văn An, chưa ứng tuyển vào vị trí trên. - Trường hợp nộp trùng: sử dụng lại ứng viên và vị trí vừa tạo hồ sơ. - Trường hợp vị trí đã đóng: chọn một vị trí khác có trạng thái CLOSED.
EXP: 1. Hồ sơ được tiếp nhận thành công và gắn chính xác với ứng viên Nguyễn Văn An cùng vị trí Senior Java Developer. 2. Hồ sơ mới được ghi nhận ở giai đoạn “Đã nộp”, kèm thời điểm tiếp nhận. 3. Khi nộp lại hồ sơ cho cùng một ứng viên và vị trí, hệ thống thông báo hồ sơ đã tồn tại và không tạo thêm hồ sơ thứ hai. 4. Khi vị trí tuyển dụng đã đóng, hệ thống từ chối tiếp nhận và không phát sinh hồ sơ mới.

## TC-05-03-01-002 | Chặn ứng tuyển trùng cùng vị trí
COND: Ứng viên đã có application cho job J.
STEPS: Tạo lại application cùng candidate và job.
DATA: Candidate C; Job J
EXP: APPLICATION_ALREADY_EXISTS; không nhân đôi application.

## TC-05-03-02-001 | Chuyển ứng viên sang giai đoạn tiếp theo trong ATS
COND: 1. Đăng nhập bằng tài khoản HR tuyển dụng có quyền phù hợp.
2. Có hồ sơ ứng tuyển APP001 ở giai đoạn sàng lọc.
STEPS: 1. Mở ATS.
2. Chuyển giai đoạn.
3. Kiểm tra hồ sơ và lịch sử.
DATA: - APP001
- giai đoạn tiếp theo hợp lệ (phỏng vấn)
EXP: 1. Hồ sơ ở giai đoạn mới đúng ứng viên/vị trí.
2. Lịch sử chuyển được ghi.

## TC-05-03-03-001 | Loại ứng viên và cập nhật trạng thái hồ sơ ứng tuyển
COND: 1. Đăng nhập bằng tài khoản HR tuyển dụng có quyền phù hợp.
2. APP002 đang trong quy trình tuyển dụng.
STEPS: 1. Thực hiện loại ứng viên.
2. Nhập lý do.
3. Mở lại hồ sơ.
DATA: - APP002
- lý do Không đạt yêu cầu kinh nghiệm
EXP: 1. Hồ sơ chuyển trạng thái bị loại.
2. Lý do được lưu.
3. Không còn ở danh sách đang xử lý.

## TC-05-03-04-001 | Chặn email ứng viên đã tồn tại
COND: Ứng viên có email QA.
STEPS: Tạo ứng viên khác cùng email.
DATA: qa.candidate@example.test
EXP: CANDIDATE_EMAIL_DUPLICATED; không thêm hồ sơ.

## TC-05-04-01-001 | Consent và bảo vệ PII khi sàng lọc AI: Ứng viên chưa đồng ý → không gửi CV sang AI; khi có đồng ý, dữ liệu định danh được khử trước khi xử lý.
COND: 1. Có tài khoản nhân sự/tuyển dụng được phép xem và xử lý hồ sơ ứng tuyển. 2. Chuẩn bị một hồ sơ có CV và mô tả công việc đầy đủ; trong CV có một số thông tin cá nhân để kiểm tra. 3. Có môi trường thử nghiệm cho phép quan sát nội dung được chuyển từ hệ thống tuyển dụng sang dịch vụ AI và nội dung AI nhận được.
STEPS: 1. Mở hồ sơ ứng tuyển đã chuẩn bị và kiểm tra trạng thái đồng ý sử dụng AI của ứng viên. 2. Thử yêu cầu sàng lọc khi ứng viên chưa đồng ý; ghi nhận hệ thống có gửi hồ sơ đi xử lý hay không. 3. Kiểm tra riêng dịch vụ AI khi nhận hồ sơ không có sự đồng ý; xác nhận dịch vụ từ chối xử lý. 4. Thử lại với trường hợp ứng viên đã đồng ý; kiểm tra nội dung CV trước khi được dùng để tạo yêu cầu cho AI. 5. Đối chiếu thông tin cá nhân trong CV ban đầu với nội dung thực tế được chuyển đến AI, đặc biệt là họ tên, email, số điện thoại và số giấy tờ tùy thân.
DATA: - Ứng viên: Nguyễn Văn An. - Vị trí: Senior Java Developer. - Mô tả công việc yêu cầu Java, Spring Boot, PostgreSQL và Docker. - CV thử nghiệm có họ tên, email, số điện thoại, ngày sinh, giới tính, tình trạng hôn nhân và số căn cước. - Thực hiện hai lượt: ứng viên chưa đồng ý và ứng viên đã đồng ý sử dụng AI.
EXP: 1. Khi ứng viên chưa đồng ý, dịch vụ AI phải từ chối xử lý hồ sơ và không chuyển nội dung CV đến mô hình AI. 2. Khi ứng viên đã đồng ý, các thông tin cá nhân thuộc phạm vi nhận diện phải được che hoặc loại bỏ trước khi nội dung CV được chuyển đến AI. 3. Kết quả sàng lọc cần có điểm phù hợp trong thang 0–100 và mức độ tin cậy rõ ràng. 4. Ở bước kết nối giữa hệ thống tuyển dụng và dịch vụ AI, trạng thái đồng ý của ứng viên phải được tôn trọng; không được tự chuyển hồ sơ đi xử lý khi ứng viên chưa chấp thuận.

## TC-05-04-02-001 | Bóc tách CV hợp lệ và kiểm tra các trường được trích xuất
COND: 1. Đăng nhập bằng tài khoản HR tuyển dụng có quyền phù hợp.
2. HR có quyền bóc tách CV, dịch vụ AI hoạt động.
STEPS: 1. Tải CV.
2. Yêu cầu bóc tách.
3. Đối chiếu từng trường với tệp gốc.
DATA: - CV_QA.pdf có tên giả An QA, email fixture, kỹ năng Java, 3 năm kinh nghiệm
EXP: 1. Trả kết quả có các trường tương ứng.
2. Không tự điền thông tin không có nguồn.

## TC-05-04-02-002 | Xử lý CV không thể đọc hoặc không hợp lệ
COND: 1. Đăng nhập bằng tài khoản HR tuyển dụng có quyền phù hợp.
2. Dịch vụ bóc tách CV hoạt động.
STEPS: 1. Tải tệp thử nghiệm.
2. Chạy bóc tách.
3. Kiểm tra phản hồi và dữ liệu ứng viên.
DATA: - broken.pdf hỏng hoặc bản scan không đọc được
EXP: 1. Lỗi được xử lý rõ ràng.
2. Không tạo hồ sơ với thông tin bịa hoặc tệp không hợp lệ.

## TC-05-04-03-001 | Sàng lọc CV và kiểm tra kết quả đánh giá mức độ phù hợp
COND: 1. Đăng nhập bằng tài khoản HR tuyển dụng có quyền phù hợp.
2. Có vị trí JOB001 và ứng viên UV001 đã đồng ý xử lý CV.
STEPS: 1. Chạy sàng lọc AI.
2. Xem điểm và nhận xét.
3. Đối chiếu CV/JD.
DATA: - JD Java/SQL, 3 năm
- CV Java/SQL, 3 năm
EXP: 1. Kết quả đánh giá gắn đúng hồ sơ, giải thích mức phù hợp dựa vào tiêu chí.
2. Không coi điểm AI là quyết định cuối.

## TC-05-05-01-001 | Lên lịch phỏng vấn cho đúng ứng viên và vòng tuyển dụng
COND: 1. Đăng nhập bằng tài khoản HR tuyển dụng có quyền phù hợp.
2. APP001 đủ điều kiện phỏng vấn.
3. Có người phỏng vấn A.
STEPS: 1. Tạo lịch phỏng vấn.
2. Chọn ứng viên, vòng và người tham gia.
3. Lưu và mở lại.
DATA: - APP001
- vòng kỹ thuật
- 15/12/2026 09:00–10:00
- A
EXP: 1. Lịch gắn đúng hồ sơ, vòng, giờ và người phỏng vấn.

## TC-05-05-02-001 | Ghi nhận phiếu đánh giá ứng viên sau phỏng vấn
COND: 1. Đăng nhập bằng tài khoản HR tuyển dụng có quyền phù hợp.
2. Có lịch phỏng vấn đã diễn ra.
3. Người đánh giá được phân công.
STEPS: 1. Mở phiếu đánh giá.
2. Nhập điểm/nhận xét.
3. Lưu.
DATA: - APP001
- điểm kỹ thuật 8/10 theo thang fixture
- nhận xét Đạt
EXP: 1. Phiếu đánh giá lưu đúng ứng viên, vòng và người chấm.

## TC-05-05-02-002 | Chặn nộp phiếu đánh giá lần thứ hai
COND: Interviewer đã nộp scorecard cho interview I.
STEPS: Nộp lần hai bằng cùng interviewer.
DATA: Interview I; interviewer E
EXP: SCORECARD_ALREADY_SUBMITTED; không nhân đôi phiếu.

## TC-05-05-02-003 | Chặn xem phiếu người khác trước khi nộp phiếu của mình
COND: Phỏng vấn có 2 thành viên; A đã nộp, B chưa nộp; B không phải HR Admin.
STEPS: B xem danh sách scorecard, sau đó nộp phiếu và xem lại.
DATA: Interview I; B chưa/đã nộp
EXP: Trước nộp: BLIND_GRADING_ACCESS_DENIED; sau nộp: được xem.

## TC-05-06-01-001 | Sinh câu hỏi phỏng vấn phù hợp với vị trí và hồ sơ ứng viên
COND: 1. Đăng nhập bằng tài khoản HR tuyển dụng có quyền phù hợp.
2. Có CV và JD thử nghiệm.
3. AI hoạt động.
STEPS: 1. Yêu cầu sinh câu hỏi.
2. Rà soát nội dung với CV/JD.
DATA: - JD Java/Spring
- CV có Spring Boot
EXP: 1. Câu hỏi bám kỹ năng và vị trí.
2. Không đưa thông tin ngoài dữ liệu đầu vào.

## TC-05-06-02-001 | Phát hiện nội dung phỏng vấn không phù hợp
COND: 1. Đăng nhập bằng tài khoản HR tuyển dụng có quyền phù hợp.
2. Dịch vụ kiểm tra nội dung phỏng vấn hoạt động.
STEPS: 1. Gửi câu hỏi vào kiểm tra tuân thủ.
2. Xem cảnh báo và lý do.
DATA: - Câu hỏi thử: Bạn dự định sinh con khi nào?
EXP: 1. Câu hỏi có nguy cơ phân biệt đối xử được cảnh báo.
2. Không tự coi cảnh báo là kết luận pháp lý.

## TC-05-08-01-001 | Tạo và gửi thư mời nhận việc cho ứng viên
COND: 1. Đăng nhập bằng tài khoản HR tuyển dụng có quyền phù hợp.
2. APP001 đã đạt vòng tuyển dụng, HR có quyền tạo offer.
STEPS: 1. Tạo offer.
2. Kiểm tra nội dung.
3. Gửi thư mời.
4. Đối chiếu trạng thái.
DATA: - APP001
- lương đề xuất 20 triệu
- ngày nhận việc 04/01/2027
EXP: 1. Offer gắn đúng ứng viên/vị trí, nội dung chính xác và chuyển trạng thái đã gửi.

## TC-05-08-02-001 | Ứng viên chấp nhận thư mời nhận việc
COND: 1. Đăng nhập bằng tài khoản HR tuyển dụng có quyền phù hợp.
2. Có offer OFF001 đã gửi, chưa phản hồi.
STEPS: 1. Thực hiện ghi nhận ứng viên chấp nhận.
2. Mở lại offer và hồ sơ.
DATA: - OFF001
- phản hồi Chấp nhận
EXP: 1. Offer chuyển trạng thái chấp nhận.
2. Hồ sơ đủ điều kiện tiếp nhận theo luồng.

## TC-05-08-02-002 | Ứng viên từ chối thư mời nhận việc
COND: 1. Đăng nhập bằng tài khoản HR tuyển dụng có quyền phù hợp.
2. Có offer OFF002 đã gửi, chưa phản hồi.
STEPS: 1. Ghi nhận từ chối offer.
2. Kiểm tra trạng thái ứng viên.
DATA: - OFF002
- phản hồi Từ chối
EXP: 1. Offer bị từ chối, không được tự chuyển thành nhân viên.

## TC-05-09-01-001 | Chuyển ứng viên đã nhận offer thành nhân viên và chống tạo trùng
COND: Offer ACCEPTED có application/candidate/job opening đầy đủ.
STEPS: 1. Chuyển thành nhân viên.
2. Gọi chuyển lại cùng offer.
3. Đối chiếu nhân viên, phân công, lương và hội nhập nếu có mẫu.
DATA: Offer ACCEPTED; sourceApplicationId cố định
EXP: Tạo hoặc trả lại đúng hồ sơ theo sourceApplicationId; không tạo nhân viên trùng. Nếu có mẫu hội nhập thì tạo tiến trình tương ứng.

## TC-05-09-01-002 | Chặn chuyển offer chưa ACCEPTED
COND: Có offer SENT hoặc DECLINED.
STEPS: Gọi chuyển thành nhân viên.
DATA: Offer chưa ACCEPTED
EXP: OFFER_NOT_ACCEPTED; không tạo hồ sơ nhân viên.

## TC-05-11-01-001 | Tạo cơ hội tuyển dụng nội bộ
COND: 1. Đăng nhập bằng tài khoản HR tuyển dụng có quyền phù hợp.
2. HR có quyền quản lý cơ hội nội bộ.
3. Vị trí đã có.
STEPS: 1. Tạo cơ hội tuyển dụng nội bộ.
2. Mở bằng tài khoản nhân viên phù hợp.
DATA: - Cơ hội QA nội bộ
- hạn 31/12/2026
EXP: 1. Cơ hội được lưu và có thể tiếp cận trong phạm vi công bố.

## TC-05-11-01-002 | Nhân viên ứng tuyển cơ hội nội bộ
COND: 1. Đăng nhập bằng tài khoản HR tuyển dụng có quyền phù hợp.
2. Cơ hội nội bộ đang mở.
3. NV001 đủ điều kiện ứng tuyển.
STEPS: 1. Đăng nhập NV001.
2. Chọn cơ hội.
3. Gửi ứng tuyển.
4. Kiểm tra hồ sơ tại HR.
DATA: - NV001
- cơ hội QA nội bộ
EXP: 1. Ứng tuyển gắn đúng nhân viên và cơ hội, hiển thị cho người xử lý.

## TC-06-01-01-001 | Tạo mẫu checklist và thiết lập các đầu việc
COND: 1. Đăng nhập bằng tài khoản HR hoặc người phụ trách hội nhập có quyền phù hợp.
2. HR có quyền quản lý mẫu hội nhập.
STEPS: 1. Tạo mẫu.
2. Thêm hai đầu việc và lưu.
3. Mở lại mẫu.
DATA: - Mẫu ONB_QA
- đầu việc Nộp giấy tờ và Nhận thiết bị
- người phụ trách HR/IT
EXP: 1. Mẫu có đủ đầu việc, đúng người phụ trách và thứ tự.

## TC-06-02-01-001 | Khởi tạo hội nhập theo checklist: Tạo tiến trình cho nhân viên mới → checklist và người phụ trách được gán đúng.
COND: 1. Đã đăng nhập bằng tài khoản HR có quyền quản lý hội nhập.
2. Đã có hồ sơ nhân viên mới chưa có tiến trình hội nhập ở trạng thái Đang hội nhập; có nhân sự làm Mentor/Buddy, Quản lý trực tiếp và ít nhất một mẫu checklist đang kích hoạt.
3. Mẫu checklist có các đầu việc thuộc nhiều nhóm: Hồ sơ & Giấy tờ, Trang thiết bị, Tài khoản CNTT, Đào tạo chuyên môn, Văn hóa & Định hướng.
4. Đang ở màn hình Tiến trình hội nhập.
STEPS: 1. Chọn Tiếp nhận nhân sự mới.
2. Chọn nhân viên mới và mẫu Checklist Hội nhập áp dụng.
3. Nhập ngày bắt đầu làm việc và ngày kết thúc thử việc dự kiến.
4. Chọn Mentor/Buddy, Quản lý trực tiếp và nhập ghi chú nếu có.
5. Chọn Bắt đầu Tiến trình Hội nhập.
6. Kiểm tra thông tin tiến trình vừa tạo và các đầu việc được sinh ra.
DATA: - Nhân viên mới: Nguyễn Văn B (NV0012).
- Mẫu checklist: Mẫu Hội nhập Kỹ sư Phần mềm (ONB_DEV).
- Ngày bắt đầu: Ngày hiện tại.
- Ngày kết thúc thử việc: Sau 60 ngày.
- Mentor/Buddy: Trần Thị C (NV0005).
- Quản lý trực tiếp: Lê Văn A (NV0002).
- Ghi chú: Chuẩn bị laptop cấu hình phát triển phần mềm.
EXP: 1. Hệ thống thông báo Đã khởi tạo tiến trình hội nhập thành công! và chuyển đến trang chi tiết tiến trình.
2. Tiến trình có trạng thái Đang hội nhập, hiển thị đúng thông tin nhân viên, mẫu checklist, Mentor và tiến độ ban đầu là 0%.
3. Các đầu việc từ mẫu checklist được sao chép đầy đủ vào đúng nhóm, có trạng thái Chờ thực hiện, nhãn Bắt buộc/Tùy chọn và người phụ trách tương ứng.
4. Nếu mẫu có đầu việc thuộc nhóm Tài khoản CNTT được gắn loại tài khoản IT, hệ thống tự động tạo yêu cầu cấp tài khoản tại màn hình Cấp tài khoản IT với trạng thái Chờ IT cấp phát.

## TC-06-02-01-002 | Chặn tiến trình hội nhập đang thực hiện bị tạo trùng
COND: NV001 có tiến trình IN_PROGRESS.
STEPS: Tạo tiến trình mới cho cùng nhân viên.
DATA: NV001; template hợp lệ
EXP: ACTIVE_PROCESS_ALREADY_EXISTS; chỉ một tiến trình đang chạy.

## TC-06-03-01-001 | OCR yêu cầu rà soát trước xác nhận: Tải giấy tờ hợp lệ/mờ → trường trích xuất có confidence; kết quả chờ HR xác nhận, không tự ghi thành dữ liệu chính thức.
COND: 1. Đã đăng nhập bằng tài khoản HR có quyền quản lý và thẩm định hồ sơ số hóa.
2. Đã có hồ sơ nhân viên trong hệ thống.
3. Đang ở màn hình Kho lưu trữ & số hóa.
4. Chuẩn bị hai tệp giấy tờ CCCD: một tệp rõ nét và một tệp ảnh mờ/độ phân giải thấp.
STEPS: 1. Chọn Thêm tài liệu số hóa, chọn nhân sự sở hữu hồ sơ và loại tài liệu CCCD.
2. Tải lần lượt tệp CCCD rõ nét và tệp CCCD bị mờ, sau đó chọn Khởi tạo hồ sơ và thực hiện bóc tách OCR.
3. Kiểm tra trạng thái tài liệu trong Kho lưu trữ & số hóa và thông tin CCCD trong hồ sơ nhân viên trước khi xác nhận.
4. Chọn Thẩm định OCR tại tài liệu cần kiểm tra để mở màn hình Thẩm định số hóa & Trích xuất OCR.
5. Kiểm tra các trường thông tin được trích xuất và chỉ số độ tin cậy (% Khớp).
6. Chỉnh sửa trường thông tin bị nhận diện sai nếu cần, sau đó chọn Xác nhận & Lưu hồ sơ.
7. Kiểm tra lại trạng thái tài liệu và thông tin CCCD trong hồ sơ nhân viên.
DATA: - Tệp 1: cccd_ro_net.png (ảnh rõ nét, ≥ 300 DPI).
- Tệp 2: cccd_mo_lowres.jpg (ảnh mờ, < 300 DPI).
- Nhân sự sở hữu: Nguyễn Văn An (NV0001).
- Loại hồ sơ: Căn cước công dân (CCCD).
- Số CCCD: 001085002914.
- Họ và tên: NGUYỄN VĂN AN.
EXP: 1. Với tệp ảnh mờ/độ phân giải thấp, hệ thống cảnh báo chất lượng ảnh không đạt yêu cầu.
2. Sau khi OCR, các trường thông tin như Số CCCD, Họ và tên, Ngày sinh, Giới tính, Quê quán, Nơi thường trú được trích xuất kèm điểm tin cậy (% Khớp). Tệp ảnh mờ có độ tin cậy thấp hơn và được đánh dấu cần rà soát thủ công.
3. Trước khi HR xác nhận, tài liệu vẫn ở trạng thái Bản nháp; thông tin trích xuất chưa được xác nhận và không tự động ghi đè dữ liệu CCCD chính thức trong hồ sơ nhân viên.
4. Sau khi HR chọn Xác nhận & Lưu hồ sơ, hệ thống thông báo Xác nhận & Lưu hồ sơ OCR thành công!, tài liệu chuyển sang trạng thái Đã thẩm định và thông tin CCCD được đồng bộ vào hồ sơ nhân viên.

## TC-06-04-01-001 | Xác nhận cấp tài khoản IT thành công
COND: 1. Đăng nhập bằng tài khoản HR hoặc người phụ trách hội nhập có quyền phù hợp.
2. Có yêu cầu IT IT001 đang chờ xử lý trong tiến trình hội nhập.
STEPS: 1. IT mở yêu cầu.
2. Xác nhận cấp.
3. Kiểm tra yêu cầu và tiến độ hội nhập.
DATA: - IT001
- tài khoản fixture
- kết quả Đã cấp
EXP: 1. Yêu cầu chuyển trạng thái thành công và ghi nhận thông tin cấp phù hợp.

## TC-06-04-01-002 | Ghi nhận yêu cầu cấp tài khoản IT thất bại
COND: 1. Đăng nhập bằng tài khoản HR hoặc người phụ trách hội nhập có quyền phù hợp.
2. Có yêu cầu IT IT002 đang chờ.
STEPS: 1. IT ghi nhận thất bại.
2. Kiểm tra trạng thái và checklist.
DATA: - IT002
- lý do Không cấp được tài khoản
EXP: 1. Lưu lý do thất bại.
2. Không đánh dấu cấp tài khoản thành công.

## TC-06-06-01-001 | Tạo buổi đào tạo và ghi nhận tham dự
COND: 1. Đăng nhập bằng tài khoản HR hoặc người phụ trách hội nhập có quyền phù hợp.
2. Có nhân viên mới NV001 và quyền tổ chức đào tạo.
STEPS: 1. Tạo buổi định hướng.
2. Thêm nhân viên.
3. Ghi nhận tham dự.
DATA: - Buổi định hướng QA
- 15/12/2026 09:00
- NV001 tham dự
EXP: 1. Lịch và danh sách tham dự lưu đúng, không gắn nhầm người.

## TC-06-06-01-002 | Hoàn tất buổi đào tạo định hướng
COND: 1. Đăng nhập bằng tài khoản HR hoặc người phụ trách hội nhập có quyền phù hợp.
2. Buổi định hướng đã diễn ra và có dữ liệu tham dự.
STEPS: 1. Mở buổi đào tạo.
2. Hoàn tất.
3. Đối chiếu trạng thái và kết quả tham dự.
DATA: - Buổi QA
- NV001 đã tham dự
EXP: 1. Buổi chuyển hoàn tất, kết quả tham dự được giữ.

## TC-06-07-01-001 | Hoàn thành đầu việc và kiểm tra tiến độ checklist
COND: 1. Đăng nhập bằng tài khoản HR hoặc người phụ trách hội nhập có quyền phù hợp.
2. Tiến trình có đầu việc chưa hoàn thành và người phụ trách hợp lệ.
STEPS: 1. Ghi nhận tiến độ ban đầu.
2. Hoàn thành đầu việc.
3. Tải lại tiến trình.
DATA: - ONB001
- đầu việc Nộp giấy tờ
EXP: 1. Đầu việc hoàn thành.
2. Tiến độ tăng đúng theo số đầu việc hoàn tất.

## TC-06-07-02-001 | Bỏ qua đầu việc và kiểm tra trạng thái, tiến độ
COND: 1. Đăng nhập bằng tài khoản HR hoặc người phụ trách hội nhập có quyền phù hợp.
2. Có đầu việc tùy chọn được phép bỏ qua.
STEPS: 1. Thực hiện bỏ qua.
2. Xem trạng thái và tiến độ.
DATA: - ONB001
- đầu việc tùy chọn
- lý do Không áp dụng
EXP: 1. Đầu việc được ghi nhận bỏ qua, tiến độ phản ánh đúng quy tắc.
2. Không coi đầu việc bắt buộc chưa xong là hoàn thành.

## TC-06-07-02-002 | Chặn bỏ qua nhiệm vụ bắt buộc
COND: Tiến trình IN_PROGRESS có task isMandatory=true.
STEPS: Thử bỏ qua task.
DATA: Task bắt buộc
EXP: CANNOT_SKIP_MANDATORY_TASK; trạng thái không đổi.

## TC-06-08-01-001 | Nghiệm thu hội nhập khi đáp ứng điều kiện
COND: 1. Đăng nhập bằng tài khoản HR hoặc người phụ trách hội nhập có quyền phù hợp.
2. Tiến trình ONB001 đã hoàn tất tất cả điều kiện bắt buộc.
STEPS: 1. HR mở nghiệm thu.
2. Xác nhận.
3. Kiểm tra trạng thái tiến trình.
DATA: - ONB001
- các đầu việc bắt buộc đã xong
EXP: 1. Nghiệm thu thành công.
2. Trạng thái hoàn tất được lưu.

## TC-06-08-01-002 | Kiểm tra nghiệm thu khi checklist chưa đáp ứng điều kiện
COND: 1. Đăng nhập bằng tài khoản HR hoặc người phụ trách hội nhập có quyền phù hợp.
2. ONB002 còn đầu việc bắt buộc chưa hoàn thành.
STEPS: 1. Thử nghiệm thu.
2. Kiểm tra thông báo và trạng thái.
DATA: - ONB002
- giấy tờ bắt buộc chưa xác nhận
EXP: 1. Chặn hoàn tất hoặc chỉ rõ điều kiện thiếu.
2. Không đánh dấu nghiệm thu thành công.

## TC-06-08-01-003 | Chặn nghiệm thu lại tiến trình đã hoàn tất
COND: Tiến trình COMPLETED.
STEPS: Gọi nghiệm thu lần nữa và kiểm tra lịch sử.
DATA: Process COMPLETED
EXP: PROCESS_ALREADY_COMPLETED; không ghi hoàn tất lần hai.
