import bcrypt,secrets,uuid,requests
from run_remaining import sql,record
pw=secrets.token_hex(12)+'Aa1!';h=bcrypt.hashpw(pw.encode(),bcrypt.gensalt()).decode();title='QA_BROADCAST_'+uuid.uuid4().hex
try:
    sql("UPDATE users SET status='ACTIVE',password_hash='"+h+"' WHERE username='codex_qa_1212'")
    base='http://127.0.0.1:8080/api/v1/';d=requests.post(base+'auth/login',json={'username':'codex_qa_1212','password':pw},timeout=20).json()['data'];header={'Authorization':'Bearer '+d['accessToken']}
    expected=set(sql("select id from users where status='ACTIVE' and deleted=false and deleted_at is null").splitlines())
    r=requests.post(base+'notifications/broadcast',headers=header,json={'title':title,'content':'QA isolated test broadcast; temporary test notification'},timeout=30)
    result=r.json().get('data') or {};received=sql("select user_id from notifications where title='"+title+"'").splitlines()
    record('TC-20-03-01-001','PASS' if r.status_code==200 and set(received)==expected and len(received)==len(expected)==result.get('recipientsCount') else 'FAIL',[{'http':r.status_code,'expected_active_count':len(expected),'reported_count':result.get('recipientsCount'),'stored_count':len(received),'recipient_set_matches':set(received)==expected}])
finally:
    sql("delete from notifications where title='"+title+"';UPDATE users SET status='LOCKED' WHERE username='codex_qa_1212'")
