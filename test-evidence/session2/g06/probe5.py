import sys
sys.path.insert(0, r'F:\Project\CYCLOSA\test-evidence')
from qa_lib import *
C='00000000-0000-0000-0000-000000000001'
print('==job titles CYC')
print(sql(f"select code||'|'||id||'|'||name from job_titles where deleted_at is null and company_id='{C}' order by code"))
print('==levels CYC')
print(sql(f"select code||'|'||id from job_levels where deleted_at is null and company_id='{C}' order by rank_order"))
print('==branches')
print(sql("select code||'|'||id||'|'||name from branches where deleted_at is null order by code"))
print('==roles perms')
print(sql("select r.code||'|'||p.code from role_permissions rp join roles r on r.id=rp.role_id join permissions p on p.id=rp.permission_id where r.code in ('SUPER_ADMIN','HR_ADMIN','HR_SPECIALIST','MANAGER','EMPLOYEE') order by r.code,p.code"))
