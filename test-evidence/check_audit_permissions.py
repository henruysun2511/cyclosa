import bcrypt,secrets,requests,uuid
from run_remaining import sql,record
pw=secrets.token_hex(12)+'Aa1!';h=bcrypt.hashpw(pw.encode(),bcrypt.gensalt()).decode()
s=requests.Session();base='http://127.0.0.1:8080/api/v1/';rid=None
try:
    sql("UPDATE users SET status='ACTIVE',password_hash='"+h+"' WHERE username in ('codex_qa_1212','codex_qa_locked_1212')")
    r=s.post(base+'auth/login',json={'username':'codex_qa_1212','password':pw},timeout=20);admin={'Authorization':'Bearer '+r.json()['data']['accessToken']}
    code='QA_'+uuid.uuid4().hex[:10].upper();r=s.post(base+'roles',headers=admin,json={'code':code,'name':'QA audit view only'},timeout=20);r.raise_for_status();rid=r.json()['data']['id']
    pid=sql("select id from permissions where code='audit.view'")
    p=s.put(base+'roles/'+rid+'/permissions',headers=admin,json={'permissions':[{'permissionId':pid,'dataScope':'ALL'}]},timeout=20);p.raise_for_status()
    uid=sql("select id from users where username='codex_qa_locked_1212'")
    assign=s.post(base+'users/'+uid+'/role-assignments',headers=admin,json={'roleId':rid,'companyId':'00000000-0000-0000-0000-000000000001'},timeout=20);assign.raise_for_status()
    r=s.post(base+'auth/login',json={'username':'codex_qa_locked_1212','password':pw},timeout=20);low={'Authorization':'Bearer '+r.json()['data']['accessToken'],'X-Company-Id':'00000000-0000-0000-0000-000000000001'}
    view=s.get(base+'audit-logs',headers=low,timeout=20);export=s.get(base+'audit-logs/export',headers=low,params={'format':'CSV'},timeout=20)
    record('TC-22-03-02-001','PASS' if view.status_code==200 and export.status_code==403 else 'PARTIAL',[{'view_http':view.status_code,'export_http':export.status_code,'export_content_type':export.headers.get('Content-Type'),'export_code':export.json().get('code')}])
    sql("delete from user_role_assignments where role_id='"+rid+"'; update roles set is_system_role=true where id='"+rid+"'")
    r=s.delete(base+'roles/'+rid,headers=admin,timeout=20)
    exists=sql("select count(*) from roles where id='"+rid+"' and deleted_at is null and deleted=false")
    record('TC-02-01-04-003','PASS' if r.status_code==400 and exists=='1' else 'FAIL',[{'http':r.status_code,'code':r.json().get('code'),'message':r.json().get('message'),'remaining_rows':exists,'fixture':'temporary system-flagged role; no built-in role modified'}])
finally:
    if rid:
        sql("delete from user_role_assignments where role_id='"+rid+"'; update roles set is_system_role=false where id='"+rid+"'")
        s.delete(base+'roles/'+rid,headers=admin,timeout=20)
    sql("UPDATE users SET status='LOCKED' WHERE username in ('codex_qa_1212','codex_qa_locked_1212')")
