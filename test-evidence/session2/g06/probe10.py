import sys, json
sys.path.insert(0, r'F:\Project\CYCLOSA\test-evidence')
from qa_lib import *
uid=ensure_user('qa_s2_g06')
api=Api('qa_s2_g06').login()
r=api.get('employees', params={'size':2})
print(r.status_code, json.dumps(body(r), ensure_ascii=False)[:600])
r=api.get('workflow-requests/inbox', params={'size':2})
print(r.status_code, json.dumps(body(r), ensure_ascii=False)[:400])
r=api.get('performance-cycles', params={'size':2})
print(r.status_code, json.dumps(body(r), ensure_ascii=False)[:400])
