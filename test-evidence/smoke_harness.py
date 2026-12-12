from qa_lib import *

u = 'qa_s2_core'
ensure_user(u)
a = Api(u).login()
print('me', a.get('auth/me').status_code)
for p in ['companies', 'employees']:
    r = a.get(p, params={'size': 2})
    print(p, r.status_code, str(body(r))[:200])
print(sql("select code from roles where code='SUPER_ADMIN'"))
