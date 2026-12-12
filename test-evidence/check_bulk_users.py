import bcrypt,secrets,uuid,requests
from run_remaining import sql,record
pw=secrets.token_hex(12)+'Aa1!';h=bcrypt.hashpw(pw.encode(),bcrypt.gensalt()).decode()
base='http://127.0.0.1:8080/api/v1/';s=requests.Session();prefix='qa_batch_'+uuid.uuid4().hex[:10]
try:
    sql("UPDATE users SET status='ACTIVE',password_hash='"+h+"' WHERE username='codex_qa_1212'")
    r=s.post(base+'auth/login',json={'username':'codex_qa_1212','password':pw},timeout=20);s.headers['Authorization']='Bearer '+r.json()['data']['accessToken']
    duplicate=sql("select email from users where username='codex_qa_1212'")
    body={'users':[{'username':prefix+str(i),'email':prefix+str(i)+'@example.invalid'} for i in range(2)]+[{'email':duplicate,'username':prefix+'dup'}]}
    before=sql("select count(*) from users where email='"+duplicate+"'")
    r=s.post(base+'users/bulk',json=body,timeout=30);d=r.json().get('data') or {}
    states=sql("select status,count(*) from users where username in ('"+prefix+"0','"+prefix+"1') group by status")
    after=sql("select count(*) from users where email='"+duplicate+"'")
    ok=r.status_code in [200,201] and d.get('totalCreated')==2 and d.get('totalSkipped')==1 and len(d.get('errors') or [])==1 and states=='PENDING_ACTIVATION|2' and before==after
    record('TC-01-05-02-001','PASS' if ok else 'FAIL',[{'http':r.status_code,'totalRequested':d.get('totalRequested'),'totalCreated':d.get('totalCreated'),'totalSkipped':d.get('totalSkipped'),'error_count':len(d.get('errors') or []),'new_user_states':states,'existing_email_count_before':before,'existing_email_count_after':after,'email_delivery_verified':False}])
finally:
    sql("UPDATE users SET status='LOCKED' WHERE username in ('codex_qa_1212','"+prefix+"0','"+prefix+"1')")
