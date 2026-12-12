# Hướng dẫn kiểm thử phiên 2 (session2)

Mục tiêu: thực thi các test case còn `NOT RUN` trong `test-evidence/cases.json`, ghi minh chứng thật vào JSON. Không sửa mã nguồn sản phẩm. Không sửa `TEST_EXECUTION_RESULTS.md`, `qa_lib.py`, `cases.json`.

## Môi trường
- Backend: http://127.0.0.1:8080/api/v1 (container `cyclosa-be`)
- PostgreSQL: container `cyclosa-postgres`, DB `cyclosa_db`, user `postgres`
- Redis: container `cyclosa-redis`
- Frontend: http://localhost:3000
- AI: http://127.0.0.1:8000 (nếu đang chạy; nếu không, ghi rõ BLOCKED/PARTIAL cho ca phụ thuộc AI)
- Công ty gốc: `00000000-0000-0000-0000-000000000001` (CYC_CORP)

## Thư viện dùng chung
Đặt script trong `test-evidence/` (hoặc thư mục con), thêm `sys.path` tới `test-evidence`, rồi:

```python
from qa_lib import *

# Tạo user riêng cho nhóm, mật khẩu mặc định Qa@2026test
ensure_user('qa_s2_g07', role_code='SUPER_ADMIN')
api = Api('qa_s2_g07').login()

r = api.get('employees', params={'size': 5})
print(r.status_code, body(r))
record('TC-04-08-01-001', 'PASS', [{'http': r.status_code, 'total': body(r)['data']['totalElements']}])
```

- `ensure_user(username, role_code, company_id, status)` tạo/reset user và gán role.
- `Api(username, password, company_id)` tự gắn Bearer + X-Company-Id.
- `sql(cmd)`, `scalar(cmd)`: chạy SQL qua docker.
- `uniq(prefix)`: mã duy nhất.
- `record(tc, status, steps, notes=None)`: ghi vào file JSON riêng của script (mặc định `test-evidence/session2/results-<tên_script>.json`). Có thể đặt biến môi trường `QA_RESULTS` để chỉ định file.
- `case(tc)` trả chi tiết case từ `cases.json`.
- `info(r)` trả `{http, code, message}`.

Trạng thái hợp lệ: PASS, FAIL, PARTIAL, BLOCKED.
- PASS: đã kiểm chứng đủ mọi kỳ vọng của case bằng API/DB/UI thật.
- FAIL: hành vi thực tế sai so với kỳ vọng (nêu rõ HTTP/code/DB).
- PARTIAL: đã kiểm chứng một phần, thiếu bước UI/điều kiện không thể tạo. Ghi rõ đã làm gì và thiếu gì.
- BLOCKED: không thể thực thi do dịch vụ/tính năng không tồn tại. Ghi rõ lý do.

Tuyệt đối không ghi PASS nếu chưa gọi API/đọc DB hoặc chưa thao tác UI thật.

## Quy ước dữ liệu
- Mọi mã/email/branch/dept... phải có tiền tố nhóm, ví dụ `S2G07_...`, `qa_s2_g07_...`.
- Chỉ tạo fixture mới; không sửa/xóa dữ liệu seed (admin, NV-2026-000xx, công ty CYC_CORP...).
- Dọn fixture của mình sau khi kiểm thử (xóa qua API hoặc SQL có điều kiện tiền tố). Với dữ liệu lịch sử cần giữ, ghi chú.
- Không đổi mật khẩu/trạng thái user chia sẻ khác. Chỉ dùng user `qa_s2_*` do mình tạo.
- Nếu cần công ty riêng để test scope, tạo company mã `S2Gxx_...` và user gắn công ty đó.

## Khi endpoint/UI không tồn tại
- Kiểm tra controller/DTO/route thật trước khi kết luận. Có thể grep trong `cyclosa_be/src/main/java`.
- Nếu case mô tả tính năng chưa có endpoint: ghi PARTIAL/BLOCKED kèm dẫn chứng (404/không có route).
- Không tự bịa kết quả.

## Ghi minh chứng
`steps` là list dict, nên gồm:
- request/response: `{'action': 'create', 'http': 201, 'code': 200, 'id': ...}`
- đọc lại DB: `{'db': 'select ...', 'rows': ...}`
- so sánh: `{'expected': ..., 'actual': ...}`
- lỗi: `{'error': '...'}`

Mỗi case cần đủ dữ kiện để người đọc tái lập. Nếu phát hiện lỗi sản phẩm, ghi FAIL/PARTIAL và mô tả bug trong `steps`.

## Kết thúc
Chạy hết case được giao, báo lại: số PASS/FAIL/PARTIAL/BLOCKED, file kết quả, các bug chính. Không sửa báo cáo tổng.
