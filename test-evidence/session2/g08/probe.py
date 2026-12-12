import sys
sys.path.insert(0, r'F:\Project\CYCLOSA\test-evidence')
from qa_lib import *

ensure_user('qa_s2_g08', password='Qa@2026test', role_code='SUPER_ADMIN')
api = Api('qa_s2_g08').login()
print('login ok', api.token[:12])

def show(name, r):
    b = body(r)
    d = b.get('data') if isinstance(b, dict) else None
    if isinstance(d, dict):
        summ = {k: (v if not isinstance(v, (list, dict)) else (f'list[{len(v)}]' if isinstance(v, list) else 'dict')) for k, v in list(d.items())[:10]}
    else:
        summ = str(d)[:200]
    print(name, r.status_code, b.get('code'), b.get('message'), summ)

show('employees', api.get('employees', params={'page': 0, 'size': 5}))
show('employees_keyword', api.get('employees', params={'page': 0, 'size': 5, 'keyword': 'Nguyen'}))
show('dashboard_overview', api.get('dashboard/overview'))
show('dashboard_personnel', api.get('dashboard/personnel'))
show('monthly_summary', api.get('attendance/monthly-summary', params={'year': 2026, 'month': 11}))
show('assistant_chat', api.post('assistant/chat', json={'query': 'Xin chao', 'conversationHistory': []}))
show('forgot_pwd', api.post('auth/forgot-password', json={'email': 'qa_s2_g08@example.invalid'}))

eid, cid = employee_by_code('NV-2026-00001')
print('employee', eid, cid)
show('employee_detail', api.get(f'employees/{eid}'))
print('counts', scalar("select count(*) from employees"), scalar("select count(*) from users"))
