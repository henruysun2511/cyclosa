import sys
sys.path.insert(0, r'F:\Project\CYCLOSA\test-evidence')
from qa_lib import *
print(sql("select table_name from information_schema.tables where table_schema='public' and (table_name like '%seat%' or table_name like '%workplace%' or table_name like '%zone%' or table_name like '%floor%') order by table_name"))
print('==cats')
print(sql("select id||'|'||code||'|'||name||'|'||company_id from asset_categories where deleted_at is null limit 10"))
print('==audit')
print(sql("select entity_type||'|'||action||'|'||entity_id from audit_logs order by occurred_at desc limit 5"))
