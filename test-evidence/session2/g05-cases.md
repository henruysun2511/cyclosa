## TC-08-01-01-001 | Tạo loại nghỉ phép với cấu hình hợp lệ
COND: 1. Đăng nhập bằng tài khoản Người dùng có quyền quản lý nghỉ phép có quyền phù hợp.
2. HR có quyền cấu hình loại nghỉ.
STEPS: 1. Tạo loại nghỉ với cấu hình trên.
2. Lưu và kiểm tra lựa chọn khi tạo đơn.
DATA: - LEAVE_QA
- tên Nghỉ kiểm thử
- hưởng lương
EXP: 1. Loại nghỉ được lưu và khả dụng theo cấu hình.

## TC-08-02-01-001 | Thiết lập chính sách phép và kiểm tra cấu hình được áp dụng
COND: 1. Đăng nhập bằng tài khoản Người dùng có quyền quản lý nghỉ phép có quyền phù hợp.
2. Có loại nghỉ và nhóm nhân viên thử nghiệm.
STEPS: 1. Tạo chính sách.
2. Gắn loại nghỉ/đối tượng.
3. Kiểm tra cấu hình và quỹ phép tạo theo chính sách.
DATA: - Chính sách QA
- 12 ngày/năm
- nhóm áp dụng A
EXP: 1. Chính sách lưu đúng đối tượng và tham số.
2. Không áp dụng ngoài phạm vi.

## TC-08-04-01-001 | Cấp quỹ phép năm theo chính sách áp dụng
COND: 1. Đăng nhập bằng tài khoản Người dùng có quyền quản lý nghỉ phép có quyền phù hợp.
2. NV001 làm đủ năm, chính sách 12 ngày/năm, chưa có quỹ năm 2027.
STEPS: 1. Cấp quỹ phép năm.
2. Mở số dư NV001.
3. Đối chiếu chính sách.
DATA: - NV001
- 2027
- 12 ngày
EXP: 1. Quỹ phép được cấp đúng năm và 12 ngày theo fixture.

## TC-08-04-01-002 | Đối chiếu quỹ phép ở mốc ngày vào làm 15 và 16
COND: Hai nhân viên bắt đầu cùng tháng; chính sách 12 ngày/năm, không thưởng thâm niên.
STEPS: Tạo quỹ năm, so sánh hai người.
DATA: Ngày vào 15/07 và 16/07; 12 ngày/năm
EXP: Lần lượt 6,0 và 5,0 ngày phép theo quy tắc pro-rata.

## TC-08-04-02-001 | Tính lại quỹ phép và đối chiếu số dư
COND: 1. Đăng nhập bằng tài khoản Người dùng có quyền quản lý nghỉ phép có quyền phù hợp.
2. NV001 có quỹ phép và đơn đã duyệt.
3. Cấu hình tính lại hợp lệ.
STEPS: 1. Ghi số dư.
2. Chạy tính lại.
3. Đối chiếu các đơn và quỹ.
DATA: - Quỹ 12 ngày
- đã dùng 2 ngày
EXP: 1. Số dư khớp chính sách và đơn đã dùng.
2. Không tính trùng 2 ngày.

## TC-08-04-03-001 | Chuyển số dư phép sang kỳ tiếp theo theo chính sách
COND: 1. Đăng nhập bằng tài khoản Người dùng có quyền quản lý nghỉ phép có quyền phù hợp.
2. Có quỹ năm trước dư 3 ngày và chính sách cho chuyển tối đa 2 ngày.
STEPS: 1. Chạy chuyển phép sang năm mới.
2. Đối chiếu số dư hai kỳ.
DATA: - NV001
- dư 3
- giới hạn chuyển 2
EXP: 1. Số chuyển không vượt giới hạn 2 ngày.
2. Không cộng trùng khi đối chiếu.

## TC-08-04-03-002 | Giới hạn số phép chuyển năm theo chính sách
COND: Còn 7 ngày phép; maxCarryoverDays=3.
STEPS: Chạy kết chuyển; đọc quỹ năm sau.
DATA: 7 ngày còn lại; tối đa 3
EXP: carriedOverDays=3; không cộng vượt giới hạn.

## TC-08-05-01-001 | Gửi và duyệt yêu cầu nghỉ
COND: 1. Tài khoản Nhân viên đang có số dư phép năm 10 ngày.
 2. Quy trình duyệt đơn nghỉ phép đã được thiết lập cho Quản lý trực tiếp.
STEPS: 1. Nhân viên mở màn hình "Đơn nghỉ phép của tôi", bấm "Tạo đơn nghỉ phép", chọn loại phép năm, ngày nghỉ hợp lệ (2 ngày) rồi bấm "Gửi đơn".
 2. Đăng nhập bằng tài khoản Quản lý trực tiếp, mở "Hộp thư phê duyệt" và bấm "Phê duyệt" đơn nghỉ đó.
 3. Kiểm tra lại trạng thái đơn và số dư phép năm của nhân viên.
DATA: - Loại nghỉ = "Nghỉ phép năm"
 - Từ ngày = "07/12/2026", Đến ngày = "08/12/2026"
 - Buổi nghỉ = "Cả ngày"
 - Lý do = "Nghỉ việc gia đình"
EXP: 1. Đơn gửi thành công với trạng thái "Chờ duyệt" và hiển thị trong hộp thư của Quản lý.
 2. Sau khi Quản lý phê duyệt, đơn chuyển sang "Đã duyệt" và số dư phép năm giảm tương ứng 2 ngày (còn 8 ngày).

## TC-08-06-01-001 | Từ chối yêu cầu không hợp lệ
COND: 1. Đã đăng nhập bằng tài khoản Nhân viên (số dư phép năm còn 1 ngày).
 2. Đang mở hộp thoại "Tạo đơn nghỉ phép".
STEPS: 1. Chọn Ngày kết thúc (08/12/2026) trước Ngày bắt đầu (10/12/2026) rồi bấm "Gửi đơn".
 2. Chọn khoảng ngày hợp lệ nhưng tổng số ngày nghỉ (3 ngày) lớn hơn số dư còn lại (1 ngày) rồi bấm "Gửi đơn".
DATA: - Lần 1: Từ ngày = "10/12/2026", Đến ngày = "08/12/2026"
 - Lần 2: Từ ngày = "07/12/2026", Đến ngày = "09/12/2026" (3 ngày, số dư còn 1 ngày)
EXP: 1. Lần 1: Hệ thống báo lỗi ngày kết thúc không được nhỏ hơn ngày bắt đầu.
 2. Lần 2: Hệ thống từ chối gửi đơn, thông báo không đủ số dư phép năm và không làm thay đổi số dư hiện tại.

## TC-08-06-02-001 | Giao diện Nghỉ phép & chặn trùng đơn
COND: 1. Đã đăng nhập bằng tài khoản Nhân viên.
 2. Đã có đơn nghỉ ngày 07/12/2026 ở trạng thái "Chờ duyệt".
STEPS: 1. Quan sát thẻ thống kê số dư phép năm trên màn hình "Nghỉ phép".
 2. Tạo thêm một đơn nghỉ mới trùng ngày 07/12/2026 (cả ngày) rồi bấm "Gửi đơn".
DATA: - Từ ngày = "07/12/2026", Đến ngày = "07/12/2026", Buổi = "Cả ngày"
EXP: 1. Thẻ số dư phép hiển thị rõ tổng phép, đã dùng, còn lại.
 2. Hệ thống chặn tạo đơn trùng ngày và hiển thị thông báo đã có đơn nghỉ trong khoảng thời gian này.

## TC-08-06-02-002 | Cho phép hai đơn nghỉ nửa ngày khác buổi
COND: Nhân viên có đơn MORNING PENDING_APPROVAL/APPROVED và đủ phép.
STEPS: Gửi AFTERNOON cùng ngày; sau đó thử MORNING trùng.
DATA: MORNING, AFTERNOON, MORNING cùng ngày làm việc
EXP: Đơn khác buổi được tạo; đơn cùng buổi bị OVERLAPPING_LEAVE_REQUEST.

## TC-08-07-01-001 | Từ chối đơn nghỉ và kiểm tra trạng thái, số dư phép
COND: 1. Đăng nhập bằng tài khoản Người dùng có quyền quản lý nghỉ phép có quyền phù hợp.
2. REQ001 đang chờ duyệt.
3. Người duyệt hợp lệ.
4. Có số dư trước xử lý.
STEPS: 1. Từ chối đơn.
2. Xem trạng thái, lý do và số dư.
DATA: - NV001
- đơn 2 ngày
- lý do Không đáp ứng kế hoạch
EXP: 1. Đơn bị từ chối.
2. Số dư không bị trừ như đơn đã duyệt.

## TC-08-08-01-001 | Hủy đơn nghỉ trong trạng thái được phép và kiểm tra hoàn trả quỹ phép
COND: 1. Đăng nhập bằng tài khoản Người dùng có quyền quản lý nghỉ phép có quyền phù hợp.
2. Có đơn nghỉ ở trạng thái cho phép hủy.
3. Đã ghi nhận số dư trước/sau duyệt.
STEPS: 1. Hủy đơn.
2. Kiểm tra trạng thái và số dư.
DATA: - REQ002
- 2 ngày
- quỹ ban đầu 10
EXP: 1. Đơn hủy theo quy tắc.
2. Phần phép đã giữ/trừ được hoàn trả đúng, không cộng trùng.

## TC-08-12-01-001 | Kiểm chứng liên thông phép đã duyệt vào snapshot công và lương
COND: Có đơn phép năm đã duyệt, kỳ công mở, kỳ lương chưa tính.
STEPS: 1. Duyệt đơn nghỉ 2 ngày.
2. Khóa kỳ công và xem snapshot.
3. Tính lương, đối chiếu paidLeaveDays và gross.
DATA: 2 ngày phép hưởng lương; ngày công chuẩn 22
EXP: Snapshot và lương phải phản ánh 2 ngày hưởng lương; không tính ngày đó như vắng mặt không phép.

## TC-10-01-01-001 | Tạo ca làm việc có khung giờ hợp lệ
COND: 1. Đăng nhập bằng tài khoản Người dùng có quyền chấm công/quản lý công có quyền phù hợp.
2. HR có quyền cấu hình ca.
3. Mã ca chưa tồn tại.
STEPS: 1. Tạo ca.
2. Nhập khung giờ và nghỉ.
3. Lưu rồi mở lại.
DATA: - SHIFT_QA
- 08:00–17:00
- nghỉ 12:00–13:00
EXP: 1. Ca lưu đúng giờ, thời lượng làm việc và trạng thái.

## TC-10-01-02-001 | Chặn xóa ca đã được phân công
COND: Ca A có bản ghi phân ca.
STEPS: Thử xóa A.
DATA: Ca có phân công
EXP: CANNOT_DELETE_ASSIGNED_SHIFT; dữ liệu giữ nguyên.

## TC-10-02-01-001 | Phân ca hàng loạt cho đúng nhân viên và ngày làm việc
COND: 1. Đăng nhập bằng tài khoản Người dùng có quyền chấm công/quản lý công có quyền phù hợp.
2. Có ca SHIFT_QA và hai nhân viên chưa phân ca ngày thử.
STEPS: 1. Phân ca hàng loạt.
2. Kiểm tra lịch từng nhân viên.
DATA: - NV001/NV002
- 15/12/2026
- SHIFT_QA
EXP: 1. Cả hai nhân viên được phân đúng ca/ngày.
2. Không phát sinh bản ghi trùng.

## TC-10-02-01-002 | Phân ca lại cùng ngày cập nhật ca cũ
COND: NV001 đã có ca A ngày D.
STEPS: 1. Phân ca B cùng ngày D.
2. Đọc lịch phân ca.
DATA: Ca A 08:00–17:00; ca B 09:00–18:00
EXP: Cập nhật bản ghi cũ thành ca B; không tạo hai bản ghi cho cùng nhân viên/ngày.

## TC-10-02-01-003 | Bỏ qua thứ Bảy và Chủ nhật khi chọn loại trừ cuối tuần
COND: Có ca A và NV001.
STEPS: Phân ca từ thứ Sáu tới thứ Hai với excludeWeekends=true.
DATA: 4 ngày gồm cuối tuần
EXP: Chỉ tạo/cập nhật ca thứ Sáu và thứ Hai.

## TC-10-03-01-001 | Đăng ký dữ liệu khuôn mặt hợp lệ
COND: 1. Đăng nhập bằng tài khoản Người dùng có quyền chấm công/quản lý công có quyền phù hợp.
2. NV001 có quyền đăng ký khuôn mặt.
3. Dịch vụ AI hoạt động.
STEPS: 1. Mở đăng ký khuôn mặt.
2. Cung cấp ảnh.
3. Xác nhận.
4. Kiểm tra trạng thái đăng ký.
DATA: - Ảnh khuôn mặt fixture được phép dùng, rõ nét
EXP: 1. Mẫu khuôn mặt được ghi nhận đúng NV001, có thể dùng cho xác thực.

## TC-10-03-01-002 | Từ chối dữ liệu khuôn mặt không đạt chất lượng
COND: 1. Đăng nhập bằng tài khoản Người dùng có quyền chấm công/quản lý công có quyền phù hợp.
2. NV001 chưa đăng ký hoặc dùng mẫu thử riêng.
STEPS: 1. Gửi ảnh không đạt chất lượng.
2. Kiểm tra thông báo và trạng thái.
DATA: - Ảnh mờ/không có khuôn mặt
EXP: 1. Không lưu mẫu khuôn mặt không hợp lệ.
2. Yêu cầu cung cấp ảnh đạt chất lượng.

## TC-10-03-01-003 | Chặn đăng ký sinh trắc khi chưa đồng ý
COND: Nhân viên có ảnh mẫu đạt chất lượng.
STEPS: Gửi enrollment với consentGiven=false.
DATA: Ảnh hợp lệ; consent=false
EXP: FACE_CONSENT_REQUIRED; không lưu embedding mới.

## TC-10-03-02-001 | Thu hồi embedding và không còn dùng để chấm công
COND: Nhân viên có enrollment active.
STEPS: Thu hồi; thử chấm công với ảnh trước đây.
DATA: Enrollment đã revoke
EXP: revokedAt được lưu, embedding bị xóa; chấm công NO_ENROLLMENT.

## TC-10-04-01-001 | Chấm công ngoài bán kính GPS vẫn lưu log thất bại
COND: Nhân viên có embedding; AI trả SUCCESS; chi nhánh có tọa độ và bán kính.
STEPS: 1. Gửi check-in ngoài bán kính, mã giao dịch mới.
2. Kiểm tra log và bảng công.
DATA: GPS cách chi nhánh > bán kính; ảnh khớp
EXP: Log OUT_OF_RANGE được lưu; không tính vào First-In/Last-Out hợp lệ.

## TC-10-04-02-001 | Check-in với khuôn mặt và vị trí hợp lệ
COND: 1. Đăng nhập bằng tài khoản Người dùng có quyền chấm công/quản lý công có quyền phù hợp.
2. NV001 đã đăng ký khuôn mặt, có ca, chưa check-in, ở vùng hợp lệ.
STEPS: 1. Mở chấm công.
2. Cấp GPS.
3. Thực hiện check-in.
4. Xem nhật ký.
DATA: - Ảnh fixture NV001
- vị trí trong 100m
- giờ 08:00
EXP: 1. Ghi nhận check-in đúng nhân viên, thời điểm và vị trí.

## TC-10-04-02-002 | Khuôn mặt không khớp được ghi nhận là FACE_MISMATCH
COND: Nhân viên đã đăng ký khuôn mặt; ảnh không khớp; GPS hợp lệ.
STEPS: Gửi check-in; kiểm tra log và bảng công.
DATA: Ảnh không khớp; transactionCode mới
EXP: Lưu log FACE_MISMATCH; không dùng log thất bại để tính công.

## TC-10-04-02-003 | Chống lặp mã giao dịch chấm công
COND: Có log với transactionCode T.
STEPS: Gửi lại giao dịch T.
DATA: transactionCode=T
EXP: DUPLICATE_PUNCH_TRANSACTION; số log không tăng.

## TC-10-04-02-004 | AI không phản hồi hoặc liveness thất bại
COND: Có embedding; giả lập AI không phản hồi và trả liveness=false trong hai lượt.
STEPS: Gửi hai giao dịch độc lập, xem kết quả log.
DATA: AI unavailable; liveness=false
EXP: AI_UNAVAILABLE hoặc LIVENESS_FAILED tương ứng; log không tính công.

## TC-10-04-03-001 | Check-out sau khi đã check-in
COND: 1. Đăng nhập bằng tài khoản Người dùng có quyền chấm công/quản lý công có quyền phù hợp.
2. NV001 có check-in hợp lệ trong ca và chưa check-out.
STEPS: 1. Thực hiện check-out.
2. Mở nhật ký và công ngày.
DATA: - NV001
- giờ check-out 17:00
- vị trí hợp lệ
EXP: 1. Ghi đúng giờ ra.
2. Cặp vào/ra thuộc cùng phiên và dữ liệu công được cập nhật.

## TC-10-04-03-002 | Check-out thành công khi thiếu check-in tạo ngày công thiếu lượt
COND: Nhân viên chưa có check-in thành công trong ngày.
STEPS: 1. Gửi check-out ảnh/GPS hợp lệ.
2. Xem bảng công nhật.
DATA: CHECK_OUT thành công lúc 17:00
EXP: Lưu log SUCCESS; bảng công nhật MISSING_CHECK_OUT, tạm tính 0,5 công.

## TC-10-07-01-001 | Tính ngày công từ lượt vào sớm nhất và lượt ra muộn nhất thành công
COND: Ca 08:00–17:00, có nhiều lượt log gồm log thất bại.
STEPS: Tạo dữ liệu log; xem công nhật và đối chiếu First-In/Last-Out.
DATA: SUCCESS vào 08:03, 08:10; ra 16:50,17:02; log lỗi 07:50
EXP: Lấy vào 08:03 và ra 17:02; bỏ qua log lỗi. Trạng thái đúng giờ nếu dung sai vào trễ >=3 phút.

## TC-10-07-01-002 | So sánh đi muộn/về sớm ở ngưỡng dung sai
COND: Ca 08:00–17:00; lateGrace=15, earlyGrace=5.
STEPS: Tính công với vào 08:15/08:16 và ra 16:55/16:54.
DATA: Bốn tổ hợp ngưỡng
EXP: Trong ngưỡng ON_TIME; vượt ngưỡng LATE/EARLY/LATE_AND_EARLY tương ứng, số phút theo chênh lệch đầy đủ.

## TC-10-08-01-001 | Gửi yêu cầu giải trình chấm công hợp lệ
COND: 1. Đăng nhập bằng tài khoản Người dùng có quyền chấm công/quản lý công có quyền phù hợp.
2. NV001 có ngày công thiếu giờ ra và được phép gửi giải trình.
STEPS: 1. Tạo giải trình.
2. Gửi.
3. Kiểm tra trạng thái và người duyệt.
DATA: - 15/12/2026
- giờ ra đề nghị 17:00
- lý do Quên check-out
EXP: 1. Yêu cầu được lưu và chuyển luồng duyệt.
2. Công chưa tự sửa trước duyệt.

## TC-10-08-02-001 | Điều chỉnh công theo yêu cầu đã duyệt
COND: 1. Đăng nhập bằng tài khoản Người dùng có quyền chấm công/quản lý công có quyền phù hợp.
2. Có giải trình đang chờ và quản lý được phân công.
STEPS: 1. Duyệt với giờ được chấp nhận.
2. Xem công ngày và lịch sử điều chỉnh.
DATA: - REQ_ATT1
- giờ ra duyệt 17:00
EXP: 1. Công cập nhật theo giờ duyệt.
2. Ghi nhận nguồn điều chỉnh và người duyệt.

## TC-10-08-02-002 | Từ chối giải trình và kiểm tra dữ liệu công không bị thay đổi
COND: 1. Đăng nhập bằng tài khoản Người dùng có quyền chấm công/quản lý công có quyền phù hợp.
2. REQ_ATT2 đang chờ.
3. Công ngày đã ghi nhận giá trị gốc.
STEPS: 1. Từ chối yêu cầu.
2. Đối chiếu giờ công trước/sau.
DATA: - Lý do Không đủ chứng từ
- giờ đề nghị 17:00
EXP: 1. Yêu cầu bị từ chối, lý do được lưu.
2. Công gốc không đổi.

## TC-10-09-01-001 | Tổng hợp công tháng theo trạng thái ngày công
COND: Có công nhật đúng giờ, đi muộn, thiếu lượt, vắng và nghỉ tuần.
STEPS: 1. Xem bảng công tháng.
2. Đối chiếu ký hiệu và tổng công, phút đi muộn/về sớm, số thiếu lượt.
DATA: ON_TIME=1; LATE=1; MISSING_CHECK_OUT; ABSENT; REST_DAY
EXP: Ngày đúng giờ/đi muộn cộng công; MISSING_CHECK_OUT ký hiệu M và tăng missingPunchCount; ABSENT ký hiệu V; REST_DAY OFF.

## TC-10-10-01-001 | Kiểm tra điều kiện trước khi khóa kỳ công và tạo snapshot
COND: 1. Đăng nhập bằng tài khoản Người dùng có quyền chấm công/quản lý công có quyền phù hợp.
2. Có kỳ công chưa khóa.
3. Dữ liệu đủ điều kiện chốt.
STEPS: 1. Chạy kiểm tra trước khóa.
2. Khóa kỳ.
3. Xem snapshot và thử sửa trực tiếp.
DATA: - Kỳ 12/2026
- NV001
- công ngày đã tổng hợp
EXP: 1. Tạo snapshot đúng kỳ.
2. Kỳ khóa ngăn chỉnh sửa trái quy trình.

## TC-10-10-01-002 | Còn đơn giải trình chờ duyệt thì chặn khóa
COND: Kỳ công mở; có đơn PENDING_APPROVAL trong kỳ.
STEPS: Pre-lock check, thử khóa; xử lý đơn rồi thử lại.
DATA: 1 đơn chờ; sau xử lý 0
EXP: canLock=false và UNRESOLVED_EXCEPTIONS_REMAINING khi còn đơn; khi không còn đơn có thể khóa và tạo snapshot.

## TC-11-01-02-001 | Gán thành phần lương cho nhân viên và đối chiếu dữ liệu tính lương
COND: 1. Đăng nhập bằng tài khoản Kế toán lương có quyền phù hợp.
2. Có thành phần phụ cấp 500.000 và nhân viên NV001 có kỳ lương hợp lệ.
STEPS: 1. Gán thành phần cho NV001.
2. Tính lương kỳ test.
3. Đối chiếu khoản phát sinh.
DATA: - NV001
- ALLOW_QA
- 500.000
EXP: 1. Chỉ NV001 nhận đúng khoản 500.000 theo cấu hình.

## TC-11-03-01-001 | Tạo yêu cầu tạm ứng tiền lương hợp lệ
COND: 1. Đăng nhập bằng tài khoản Kế toán lương có quyền phù hợp.
2. NV001 đủ điều kiện tạm ứng, chưa có yêu cầu trùng.
STEPS: 1. Tạo yêu cầu tạm ứng.
2. Gửi.
3. Mở lại yêu cầu.
DATA: - NV001
- số tiền 2.000.000
- kỳ 12/2026
EXP: 1. Yêu cầu lưu đúng số tiền, nhân viên và trạng thái chờ xử lý.

## TC-11-03-02-001 | Phê duyệt và giải ngân khoản tạm ứng
COND: 1. Đăng nhập bằng tài khoản Kế toán lương có quyền phù hợp.
2. Yêu cầu tạm ứng ADV001 đang chờ duyệt.
3. Người duyệt/kế toán hợp lệ.
STEPS: 1. Phê duyệt.
2. Xác nhận giải ngân.
3. Đối chiếu trạng thái và số tiền.
DATA: - ADV001
- 2.000.000
EXP: 1. Tạm ứng được ghi nhận đã giải ngân đúng số tiền, không ghi nhận hai lần.

## TC-11-03-02-002 | Đối chiếu khoản tạm ứng với dữ liệu khấu trừ khi tính lương
COND: 1. Đăng nhập bằng tài khoản Kế toán lương có quyền phù hợp.
2. ADV001 đã giải ngân và kỳ lương liên quan chưa chốt.
STEPS: 1. Tính lương.
2. Kiểm tra dòng khấu trừ tạm ứng và thực lĩnh.
DATA: - Lương trước khấu trừ 20 triệu
- tạm ứng 2 triệu
EXP: 1. Tạm ứng được khấu trừ một lần đúng 2 triệu theo quy tắc kỳ.

## TC-11-04-02-001 | Tạo mới kỳ lương khi bỏ trống hoặc nhập ngày không hợp lệ
COND: 1. Đã đăng nhập bằng tài khoản HR/Kế toán lương.
 2. Đang mở hộp thoại "Tạo kỳ lương mới".
STEPS: 1. Để trống mã kỳ lương, tên kỳ lương hoặc ngày bắt đầu/kết thúc rồi bấm "Lưu".
 2. Nhập ngày kết thúc nhỏ hơn ngày bắt đầu rồi bấm "Lưu".
DATA: - Lần 1: Mã kỳ = "", Tên kỳ = ""
 - Lần 2: Ngày bắt đầu = "01/03/2026", Ngày kết thúc = "25/02/2026"
EXP: 1. Hệ thống không cho phép lưu.
 2. Hiển thị thông báo yêu cầu nhập đủ các trường bắt buộc và cảnh báo ngày kết thúc phải sau ngày bắt đầu.

## TC-11-05-01-001 | Kiểm tra dữ liệu đầu vào đầy đủ trước khi tính lương
COND: 1. Đăng nhập bằng tài khoản Kế toán lương có quyền phù hợp.
2. Kỳ lương nháp có hợp đồng và bảng công đã chốt, dữ liệu cấu hình đầy đủ.
STEPS: 1. Chạy kiểm tra điều kiện trước tính.
2. Xem kết quả.
DATA: - Kỳ 12/2026
- NV001
- công đã khóa
EXP: 1. Đầu vào đủ được xác nhận.
2. Có thể tiếp tục tính lương.

## TC-11-05-01-002 | Tính lương khi chưa có snapshot kỳ công
COND: Kỳ lương chưa duyệt/khóa; nhân viên có lương cơ bản; không tồn tại kỳ công tương ứng.
STEPS: 1. Chạy precheck.
2. Tính lương.
3. Đối chiếu ngày công đầu vào.
DATA: Lương cơ bản 22.000.000; công chuẩn 22; không có snapshot
EXP: Precheck cảnh báo chưa khóa snapshot nhưng isReady=true nếu không có errors; tính theo công chuẩn mặc định.

## TC-11-05-01-003 | Thiếu lịch sử lương sử dụng lương mặc định
COND: Nhân viên chưa có SalaryHistory hiệu lực cuối kỳ; không có snapshot.
STEPS: Precheck rồi tính lương; đọc mức lương đầu vào.
DATA: Thiếu SalaryHistory; standardDays=22
EXP: Cảnh báo thiếu lương cơ bản; engine được cấp baseSalary=10.000.000 mặc định. Ghi nhận rủi ro dữ liệu.

## TC-11-06-01-001 | Tính lương từ dữ liệu đã chốt
COND: 1. Đã đăng nhập bằng tài khoản Kế toán lương.
 2. Kỳ công tháng đã được khóa; nhân viên có lương cơ bản 22.000.000đ, công thực tế 20 ngày, nghỉ phép hưởng lương 2 ngày, phụ cấp 1.000.000đ, tạm ứng 2.000.000đ.
STEPS: 1. Mở màn hình "Quản lý kỳ lương", chọn kỳ lương đang mở.
 2. Bấm "Kiểm tra điều kiện" rồi bấm "Tính lương".
 3. Mở chi tiết dòng lương của nhân viên để đối chiếu thu nhập gộp, bảo hiểm, thuế và thực lĩnh.
DATA: - Lương cơ bản = "22.000.000"
 - Ngày công chuẩn = "22", Công thực tế = "20", Phép hưởng lương = "2"
 - Phụ cấp = "1.000.000", Tạm ứng = "2.000.000"
EXP: 1. Tính lương thành công.
 2. Tổng thu nhập gộp = 23.000.000đ; bảo hiểm NLĐ đóng = 2.310.000đ (10.5%); các khoản khấu trừ và thực lĩnh khớp đúng công thức đầu vào.

## TC-11-06-02-001 | Đối chiếu tiền làm thêm và làm đêm theo hệ số trong code
COND: Bộ máy tính lương, fixture có lương cơ bản 17.600.000, công chuẩn 22.
STEPS: Tính với mỗi loại OT 1 giờ và 1 giờ đêm.
DATA: HourlyRate=100.000; weekday/weekend/holiday/night=1h
EXP: OT lần lượt 150.000, 200.000, 300.000; phụ trội đêm 30.000; tổng 680.000.

## TC-11-06-03-001 | Áp dụng trần bảo hiểm theo hằng số hiện tại
COND: Bộ máy tính lương có insuranceSalary > trần.
STEPS: Tính với insuranceSalary=50.000.000.
DATA: Trần 46.800.000 theo code; tỷ lệ NLĐ 10,5%
EXP: Cơ sở tính bảo hiểm 46.800.000; tổng NLĐ 4.914.000 theo hằng số code.

## TC-11-06-04-001 | Đối chiếu các mốc thuế lũy tiến trong code
COND: Có thể chạy PayrollCalculationEngine.calculatePitTaxProgressive.
STEPS: Tính với thu nhập chịu thuế 0, 10, 30, 60, 100, 110 triệu.
DATA: Các mốc thu nhập chịu thuế
EXP: Thuế tương ứng 0; 500.000; 2.500.000; 8.500.000; 20.500.000; 24.000.000 theo công thức code.

## TC-11-06-05-001 | Đối chiếu giảm trừ người phụ thuộc và net salary
COND: Lương gross=23 triệu, bảo hiểm NLĐ=2.310.000, tạm ứng=2 triệu.
STEPS: Tính với 0 và 1 người phụ thuộc.
DATA: Giảm trừ bản thân 15,5 triệu; mỗi người 6,2 triệu (code)
EXP: 0 người: thu nhập tính thuế 5.190.000, thuế 259.500, net 18.430.500. 1 người: thuế 0, net 18.690.000.

## TC-11-07-02-001 | Điều chỉnh khoản lương và kiểm tra tổng tiền sau điều chỉnh
COND: 1. Đăng nhập bằng tài khoản Kế toán lương có quyền phù hợp.
2. Có bản ghi lương đang được phép điều chỉnh.
STEPS: 1. Ghi tổng ban đầu.
2. Nhập điều chỉnh.
3. Lưu.
4. Đối chiếu các khoản và tổng.
DATA: - NV001
- thêm khoản 500.000
- lý do Bổ sung phụ cấp
EXP: 1. Khoản điều chỉnh và tổng được cập nhật theo công thức.
2. Lưu lý do.

## TC-11-07-02-002 | Chặn tính lại và chỉnh dòng lương khi đã APPROVED hoặc LOCKED
COND: Có kỳ APPROVED và LOCKED, mỗi kỳ có bản ghi lương.
STEPS: Gọi calculatePayroll và manualAdjustLine trên hai kỳ.
DATA: APPROVED; LOCKED
EXP: PAYROLL_PERIOD_ALREADY_LOCKED; dữ liệu lương không đổi.

## TC-11-08-01-001 | Duyệt, khóa kỳ và bảo vệ phiếu lương
COND: 1. Có kỳ lương đã được duyệt và chuyển sang trạng thái "Đã khóa".
 2. Có tài khoản Nhân viên A và phiếu lương của Nhân viên B.
STEPS: 1. Kế toán lương mở kỳ lương "Đã khóa" và thử bấm "Tính lại lương" hoặc "Chỉnh sửa".
 2. Nhân viên A đăng nhập, mở mục "Phiếu lương của tôi" để kiểm tra danh sách hiển thị.
 3. Nhân viên A thử truy cập trực tiếp đường dẫn xem chi tiết phiếu lương bằng mã phiếu của Nhân viên B.
DATA: - Kỳ lương = "Tháng 01/2026 (Đã khóa)"
 - Người xem = "Nhân viên A"
 - Phiếu lương mục tiêu = "Phiếu lương của Nhân viên B"
EXP: 1. Kỳ lương đã duyệt/khóa không cho phép tính lại hoặc chỉnh sửa.
 2. Mục "Phiếu lương của tôi" chỉ hiển thị phiếu lương của Nhân viên A.
 3. Khi Nhân viên A mở trực tiếp đường dẫn chi tiết phiếu lương của Nhân viên B, hệ thống phải từ chối, không lộ số liệu lương của người khác.

## TC-11-08-02-001 | Từ chối kỳ lương và kiểm tra trạng thái xử lý
COND: 1. Đăng nhập bằng tài khoản Kế toán lương có quyền phù hợp.
2. Kỳ lương đang chờ duyệt, người duyệt có quyền.
STEPS: 1. Từ chối kỳ.
2. Xem trạng thái, lịch sử và quyền chỉnh sửa.
DATA: - Kỳ 12/2026
- lý do Cần đối chiếu khoản phụ cấp
EXP: 1. Kỳ không được coi đã duyệt/chi trả.
2. Lý do được ghi nhận.

## TC-11-09-01-001 | Ghi nhận thanh toán thành công và cập nhật trạng thái chi trả
COND: 1. Đăng nhập bằng tài khoản Kế toán lương có quyền phù hợp.
2. Có kỳ lương đủ điều kiện chi trả, khoản thanh toán đang chờ.
STEPS: 1. Ghi nhận kết quả chi trả.
2. Xem bản ghi và tổng quan kỳ.
DATA: - PAY001
- NV001
- số tiền 15.000.000
- kết quả thành công
EXP: 1. Bản ghi thanh toán thành công với đúng số tiền, không ghi nhận trùng.

## TC-11-09-01-002 | Ghi nhận thanh toán thất bại
COND: 1. Đăng nhập bằng tài khoản Kế toán lương có quyền phù hợp.
2. Có khoản PAY002 đang chờ chi trả.
STEPS: 1. Ghi nhận thất bại.
2. Đối chiếu trạng thái và báo cáo.
DATA: - PAY002
- phản hồi thất bại
- lý do Tài khoản không hợp lệ
EXP: 1. Khoản ở trạng thái thất bại.
2. Không tính vào số đã chi thành công.

## TC-11-09-02-001 | Thực hiện lại khoản thanh toán thất bại
COND: 1. Đăng nhập bằng tài khoản Kế toán lương có quyền phù hợp.
2. PAY002 đã thất bại, đủ điều kiện xử lý lại.
STEPS: 1. Thực hiện retry.
2. Ghi nhận kết quả thử thành công.
3. Xem lịch sử.
DATA: - PAY002
- thông tin chi trả fixture đã sửa
EXP: 1. Khoản được xử lý lại theo luồng.
2. Không tạo chi trả thành công trùng.

## TC-11-10-01-001 | Đối chiếu các khoản thu nhập, khấu trừ và thực lĩnh trên phiếu lương
COND: 1. Đăng nhập bằng tài khoản Kế toán lương có quyền phù hợp.
2. Kỳ lương đã có phiếu lương hợp lệ và bản ghi chi tiết.
STEPS: 1. Mở phiếu lương.
2. Đối chiếu từng khoản với bản ghi và phép tính.
DATA: - NV001
- tổng thu nhập 20 triệu
- khấu trừ fixture 3 triệu
- thực lĩnh 17 triệu
EXP: 1. Thu nhập, khấu trừ và thực lĩnh khớp dữ liệu đã tính.

## TC-11-10-02-001 | Không cho nhân viên đọc phiếu lương người khác qua ID
COND: Hai nhân viên A/B đã có payslip; A không có quyền xem lương B.
STEPS: Đăng nhập A, thử truy cập API chi tiết payslip B.
DATA: Payslip UUID của B
EXP: Không trả dữ liệu lương B. Ghi nhận lỗi nếu API cho xem.

## TC-11-08-01-002 | Duyệt kỳ lương hợp lệ
COND: Kỳ lương đủ điều kiện duyệt
STEPS: Duyệt kỳ; đối chiếu trạng thái
DATA: Kỳ lương thử nghiệm
EXP: Kỳ chuyển trạng thái đúng quy trình

## TC-11-08-01-003 | Khóa kỳ lương và bảo vệ dữ liệu
COND: Kỳ lương đã được duyệt
STEPS: Khóa kỳ; thử điều chỉnh sau khóa
DATA: Kỳ lương thử nghiệm
EXP: Từ chối sửa dữ liệu đã khóa

## TC-11-10-02-002 | Nhân viên xem phiếu lương của chính mình
COND: Nhân viên có phiếu lương
STEPS: Tra cứu qua API cá nhân; đối chiếu dữ liệu
DATA: Phiếu lương giả lập
EXP: Chỉ trả đúng phiếu của người đăng nhập

## TC-11-10-02-003 | Kiểm tra quyền xem phiếu lương quản trị
COND: Có HR được cấp quyền và nhân viên thường
STEPS: Thử API danh sách theo kỳ và chi tiết bằng từng vai trò
DATA: Phiếu lương giả lập
EXP: Chỉ vai trò được phép xem trong phạm vi; từ chối vai trò khác
