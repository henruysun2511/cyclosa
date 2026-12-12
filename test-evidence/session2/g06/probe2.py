import sys
sys.path.insert(0, r'F:\Project\CYCLOSA\test-evidence')
from qa_lib import *
for t in ['employees','employee_work_assignments','users','user_role_assignments','workflow_definitions','workflow_definition_steps','workflow_requests','workflow_request_steps','workflow_delegations']:
    cols = sql("select column_name||':'||data_type||':'||is_nullable||':'||coalesce(column_default,'') from information_schema.columns where table_name='"+t+"' order by ordinal_position")
    print('==',t)
    print(cols)
print('==companies')
print(sql("select id||'|'||code||'|'||name from companies order by code"))
print('==employees company')
print(sql("select employee_code||'|'||id||'|'||company_id||'|'||coalesce(user_id::text,'')||'|'||status from employees where deleted_at is null order by company_id, employee_code"))
