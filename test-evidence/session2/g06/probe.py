import sys
sys.path.insert(0, r'F:\Project\CYCLOSA\test-evidence')
from qa_lib import *
print('roles:')
print(sql("select code||'|'||coalesce(name,'') from roles where deleted_at is null and deleted=false order by code"))
print('permissions count', scalar("select count(*) from permissions"))
print(sql("select code from permissions where code in ('workflow.manage','performance.view','performance.manage','performance.review','performance.finalize','succession.view','succession.manage','reward.view','reward.manage','discipline.view','discipline.manage','discipline.decide','complaint.manage','offboarding.view','offboarding.create','offboarding.approve','offboarding.clearance','offboarding.complete','offboarding.interview','offboarding.delete') order by code"))
print('employees')
print(sql("select employee_code||'|'||id||'|'||coalesce(user_id::text,'') from employees where deleted_at is null order by employee_code limit 15"))
print('job titles')
print(sql("select code||'|'||id||'|'||name from job_titles where deleted_at is null order by code limit 20"))
print('departments')
print(sql("select code||'|'||id from departments where deleted_at is null order by code limit 10"))
