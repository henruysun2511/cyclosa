import sys
sys.path.insert(0, r'F:\Project\CYCLOSA\test-evidence')
from qa_lib import *
for t in ['departments','department_versions','job_titles','job_levels','branches','job_title_versions']:
    try:
        cols = sql("select column_name from information_schema.columns where table_name='"+t+"' order by ordinal_position")
        print('==',t, cols.replace('\n',','))
    except Exception as e:
        print('==',t,e)
print('==dept CYC')
print(sql("select d.code||'|'||d.id||'|'||coalesce(d.company_id::text,'') from departments d where d.deleted_at is null order by d.code"))
