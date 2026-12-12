import sys
sys.path.insert(0, r'F:\Project\CYCLOSA\test-evidence')
from qa_lib import *
print('==employees CYC_CORP')
print(sql("select e.employee_code||'|'||e.id||'|'||coalesce(e.user_id::text,'')||'|'||e.last_name||' '||e.first_name from employees e where e.deleted_at is null and e.company_id='00000000-0000-0000-0000-000000000001' order by employee_code"))
print('==assignments')
print(sql("select e.employee_code||'|'||wa.id||'|'||d.code||'|'||jt.code||'|'||b.code||'|'||jl.code||'|'||coalesce(m.employee_code,'') from employee_work_assignments wa join employees e on e.id=wa.employee_id left join departments d on d.id=wa.department_id left join job_titles jt on jt.id=wa.job_title_id left join branches b on b.id=wa.branch_id left join job_levels jl on jl.id=wa.job_level_id left join employees m on m.id=wa.manager_employee_id where wa.deleted_at is null and e.company_id='00000000-0000-0000-0000-000000000001' order by e.employee_code"))
print('==branches')
print(sql("select code||'|'||id||'|'||company_id from branches where deleted_at is null order by company_id, code"))
print('==joblevels')
print(sql("select code||'|'||id from job_levels where deleted_at is null order by code limit 10"))
