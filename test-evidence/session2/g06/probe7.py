import sys
sys.path.insert(0, r'F:\Project\CYCLOSA\test-evidence')
from qa_lib import *
for t in ['payroll_record_lines','seats','seat_rows','zones','floors','asset_categories']:
    cols = sql("select column_name||':'||data_type||':'||is_nullable from information_schema.columns where table_name='"+t+"' order by ordinal_position")
    print('==',t); print(cols)
print('==seats sample')
print(sql("select s.id||'|'||s.seat_code||'|'||s.status from seats s where s.deleted_at is null limit 5"))
print('==asset cats')
print(sql("select id||'|'||code||'|'||name||'|'||company_id from asset_categories where deleted_at is null limit 10"))
print('==audit sample')
print(sql("select entity_type||'|'||action||'|'||entity_id from audit_logs order by occurred_at desc limit 5"))
