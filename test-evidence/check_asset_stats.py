import bcrypt,secrets,requests
from run_remaining import sql,record
pw=secrets.token_hex(12)+'Aa1!';h=bcrypt.hashpw(pw.encode(),bcrypt.gensalt()).decode();company='00000000-0000-0000-0000-000000000001';base='http://127.0.0.1:8080/api/v1/';s=requests.Session()
try:
    sql("UPDATE users SET status='ACTIVE',password_hash='"+h+"' WHERE username='codex_qa_1212'")
    d=s.post(base+'auth/login',json={'username':'codex_qa_1212','password':pw},timeout=20).json()['data'];s.headers.update({'Authorization':'Bearer '+d['accessToken'],'X-Company-Id':company})
    r=s.get(base+'assets/statistics',timeout=20);actual=r.json().get('data') or {}
    q=sql("select count(*),count(*) filter(where status='ASSIGNED'),count(*) filter(where status='AVAILABLE'),count(*) filter(where status in ('IN_REPAIR','DAMAGED')),coalesce(sum(purchase_price),0) from assets where deleted_at is null and company_id='"+company+"'")
    values=q.split('|');keys=['totalAssets','assignedAssets','availableAssets','maintenanceAssets','totalValue'];expected={k:float(v) for k,v in zip(keys,values)}
    record('TC-19-06-01-001','PASS' if r.status_code==200 and all(actual.get(k)==v for k,v in expected.items()) else 'FAIL',[{'company_header':company,'http':r.status_code,'expected_sql':expected,'actual_api':actual,'resolution':'Prior BUG-007 withdrawn: required company header was missing from test harness.'}])
finally:sql("UPDATE users SET status='LOCKED' WHERE username='codex_qa_1212'")
