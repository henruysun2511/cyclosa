import json, re, collections
from pathlib import Path
import openpyxl

root=Path(__file__).resolve().parent.parent
book=root/'Tài liệu kiểm thử.xlsx'
w=openpyxl.load_workbook(book,read_only=True)
records={}
for sheet in w:
    if not sheet.title.strip().startswith('TC'): continue
    for row in sheet.iter_rows(min_row=9,max_col=12,values_only=True):
        if row[0] and str(row[0]).startswith('TC-'):
            records[row[0]]=dict(sheet=sheet.title,row=row,status='NOT RUN',actual='Chưa thực thi đầy đủ trong phiên này.')

for tc,r in records.items():
    row=r['row']; actual=str(row[9] or '')
    if actual.startswith('12/12/2026:') or actual.startswith('12/12/2026,'):
        r.update(status='PASS' if row[10]=='Pass' else 'FAIL' if row[10]=='Fail' else 'PARTIAL',actual=actual)

overrides={
 'TC-21-07-02-001':('PASS','Hai tài khoản có hội thoại độc lập; đọc, xóa, chat tiếp hội thoại người khác đều 404/4801; chủ sở hữu đọc trước/sau trả 200 và dữ liệu không đổi.'),
 'TC-19-06-01-001':('PARTIAL','SUPER_ADMIN fixture có assignment công ty chính; API trả 0, SQL công ty chính có 4 ASSIGNED. Fixture chưa có employee nên service có thể fallback công ty đầu tiên. BUG-007 cần xác minh lại với fixture có employee/company; chưa kết luận sai thống kê.'),
 'TC-02-01-02-002':('PARTIAL','API tạo/tra cứu vai trò trả 201/200, mã/tên khớp. Chưa thực hiện các bước màn hình quản lý vai trò.'),
 'TC-02-01-03-001':('PARTIAL','API cập nhật trả 200; chưa có bằng chứng đọc lại tên/mô tả và quyền sau update theo toàn bộ kịch bản.'),
 'TC-02-01-04-001':('PARTIAL','API xóa vai trò thử trả 200; chưa có bằng chứng kiểm tra khả dụng để gán và đối chiếu vai trò khác.'),
 'TC-02-02-02-001':('PARTIAL','Cấu hình quyền tài liệu VIEW/OWN lưu đúng một bản ghi DB; chưa đăng nhập lại và kiểm tra truy cập tài liệu A/B. Kết luận Pass trước đây được thu hồi.'),
}
for tc,(status,actual) in overrides.items(): records[tc].update(status=status,actual=actual)
evidence=root/'test-evidence/remaining-results.json'
if evidence.exists():
    for r in json.loads(evidence.read_text(encoding='utf-8')):
        if r['status'] in ['PASS','FAIL','PARTIAL']:
            records[r['tc']].update(status=r['status'],actual=json.dumps(r['steps'],ensure_ascii=False))

counts=collections.Counter(r['status'] for r in records.values())
lines=['# Nhật ký kiểm thử CYCLOSA HRM','',
 'Ngày: 12/12/2026 (Asia/Bangkok). Nguồn: `Tài liệu kiểm thử.xlsx`; 410 mã TC duy nhất.',
 'Môi trường thử nghiệm riêng đã được người dùng cho phép tạo/sửa/xóa dữ liệu. Frontend 3000, backend 8080, AI 8000; PostgreSQL/Redis chạy Docker.',
 '', '## Trạng thái thực thi', '',
 'Báo cáo thay thế các số đếm trước đây bị trộn kết quả lịch sử, kết quả một phần và bài test tự động. NOT RUN là chưa thực thi, không phải Blocked. PARTIAL là có kiểm tra nhưng chưa đủ bước/điều kiện.', '',
 '| Trạng thái | Số ca |','|---|---:|']
lines += [f'| {k} | {counts[k]} |' for k in ['PASS','FAIL','PARTIAL','NOT RUN']]
lines += ['', '**Chưa hoàn thành kiểm thử toàn bộ.** Danh mục bên dưới liệt kê đủ từng mã, điều kiện, bước, kỳ vọng và kết quả thực tế. Trạng thái lịch sử trong Excel chỉ phục vụ đối chiếu.', '',
 '## Điều kiện đang chặn chạy tiếp', '',
 'Backend host trước đó bị gián đoạn. Lượt tiếp theo đã phục hồi bằng container cyclosa-be dùng image đã build, profile docker; đăng nhập API đã được xác minh. Thông tin runtime/image: [runtime.json](test-evidence/runtime.json). Frontend và AI vẫn chạy trên host. Cần xác minh kết nối AI từ container trước các ca tích hợp AI.', '',
 '## Lỗi và các phát hiện cần xác minh', '',
 '| Mã | Kết luận | Minh chứng |','|---|---|---|',
 '| BUG-001/002 | Kết quả lịch sử; cần chạy lại lỗi phạm vi hồ sơ/phiếu lương | Workbook nguồn |',
 '| BUG-003 | Sai thông báo password rỗng so với kỳ vọng; mức thấp | [Ảnh](test-evidence/BUG-003-empty-password.png) |',
 '| BUG-004 | EMPLOYEE mặc định xem được danh sách tài khoản, HTTP 200 | [JSON](test-evidence/BUG-004-account-list.json) |',
 '| BUG-005 | EMPLOYEE mặc định khóa/mở khóa tài khoản thử khác, HTTP 200 và DB đổi trạng thái. Kiểm tra bổ sung ngoài mã TC | [JSON](test-evidence/BUG-005-account-lock.json) |',
 '| BUG-006 | 2001 ký tự bị chặn với code 4000 thay vì 4806 như tài liệu | [JSON](test-evidence/BUG-006-chat-length.json) |',
 '| BUG-007 | Đã loại bỏ: gửi X-Company-Id đúng công ty thì API khớp toàn bộ thống kê SQL. Lỗi fixture thiếu header công ty | [Log chạy lại](test-evidence/remaining-results.json) |',
 '', '## Bộ kiểm thử tự động', '',
 'AI chạy lại từ đúng thư mục cyclosa_ai: `python -m pytest tests -q --junitxml=../test-evidence/ai-suite.xml`: **32 passed** trong 32.64 giây. Lượt trước chạy từ thư mục gốc cho 25 passed/7 failed vì không nạp đúng cấu hình; không coi đó là lỗi sản phẩm. [JUnit XML](test-evidence/ai-suite.xml). Không quy đổi bài pytest thành số TC nghiệp vụ.',
 'Backend có `mvnw.cmd`; lệnh cũ không chạy vì PowerShell cần tiền tố `./`. Nhận định trước đây repository thiếu wrapper là sai.',
 '', '## Danh mục toàn bộ 410 ca', '']
java=root/'test-evidence/java-suite-results.json'
if java.exists():
    suite=json.loads(java.read_text(encoding='utf-8')); totals=collections.Counter(x['status'] for x in suite)
    lines[-3:-3]=['', 'Java: `./mvnw.cmd test -q`: '+str(dict(totals))+'. Tổng 68 bài; không quy đổi thành mã TC nghiệp vụ. Chi tiết: [java-suite-results.json](test-evidence/java-suite-results.json). Lỗi context gồm thiếu ContractAppendixDto; failure gồm AuditMaskingUtilsTest.testMaskPartialKeys.', '']
bugs=root/'test-evidence/additional-bugs.json'
if bugs.exists():
    lines += ['', '## Lỗi bổ sung', '']
    for b in json.loads(bugs.read_text(encoding='utf-8')):
        lines += [f'### {b["id"]} — {b["case"]}', '', f'- Mức độ: {b["severity"]}', f'- Tái hiện: {b["steps"]}',f'- Kỳ vọng: {b["expected"]}',f'- Thực tế: {b["actual"]}',f'- Bằng chứng: {b["evidence"]}', '']
    lines += ['## Kết quả từng mã test case', '']
def clean(x): return str(x or '').replace('\r','').replace('\n','<br>')
for tc,r in records.items():
    row=r['row']
    lines += [f'### {tc} — {clean(row[3])}', '',f'- Tab: {r["sheet"]}; trạng thái phiên này: **{r["status"]}**; trạng thái lịch sử workbook: {clean(row[10])}.',f'- Điều kiện: {clean(row[5])}',f'- Bước thực hiện: {clean(row[6])}',f'- Dữ liệu: {clean(row[7])}',f'- Kỳ vọng: {clean(row[8])}',f'- Kết quả phiên này: {clean(r["actual"])}','']
(root/'TEST_EXECUTION_RESULTS.md').write_text('\n'.join(lines),encoding='utf-8')
(root/'test-evidence/case-status.json').write_text(json.dumps({tc:dict(status=r['status'],actual=r['actual']) for tc,r in records.items()},ensure_ascii=False,indent=2),encoding='utf-8')
assert len(records)==410
print(dict(counts))
