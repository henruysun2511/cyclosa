import bcrypt,secrets,requests,uuid,datetime,json
from run_remaining import sql,record
pw=secrets.token_hex(12)+'Aa1!';h=bcrypt.hashpw(pw.encode(),bcrypt.gensalt()).decode()
s=requests.Session();base='http://127.0.0.1:8080/api/v1/'
try:
    sql("UPDATE users SET status='ACTIVE',password_hash='"+h+"' WHERE username='codex_qa_1212'")
    r=s.post(base+'auth/login',json={'username':'codex_qa_1212','password':pw},timeout=20);s.headers['Authorization']='Bearer '+r.json()['data']['accessToken']
    steps=[]
    for days in [180,181]:
        end=datetime.datetime(2026,12,12);start=end-datetime.timedelta(days=days)
        r=s.get(base+'audit-logs',params={'from':start.isoformat(),'to':end.isoformat()},timeout=20)
        steps.append({'days':days,'http':r.status_code,'code':r.json().get('code'),'message':r.json().get('message')})
    record('TC-22-02-01-001','PASS' if steps[0]['http']==200 and steps[1]['http']==400 else 'FAIL',steps)
    row=sql("select id,qr_token from workplace_seats where qr_token is not null and deleted_at is null limit 1").split('|');sid,token=row
    r=s.get(base+'workplace/qr/resolve',params={'token':token},timeout=20);d=r.json().get('data') or {}
    record('TC-23-07-02-001','PASS' if r.status_code==200 and d.get('targetId')==sid and d.get('targetType')=='SEAT' else 'FAIL',[{'http':r.status_code,'targetId':d.get('targetId'),'expectedId':sid,'targetType':d.get('targetType')}])
    r=s.get(base+'workplace/qr/resolve',params={'token':'qa-invalid-'+uuid.uuid4().hex},timeout=20)
    record('TC-23-07-02-002','PASS' if r.status_code in [400,404] else 'FAIL',[{'http':r.status_code,'code':r.json().get('code'),'message':r.json().get('message')}])
finally:sql("UPDATE users SET status='LOCKED' WHERE username='codex_qa_1212'")
