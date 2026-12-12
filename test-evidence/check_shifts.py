import bcrypt,secrets,requests,uuid
from run_remaining import sql,record
pw=secrets.token_hex(12)+'Aa1!';h=bcrypt.hashpw(pw.encode(),bcrypt.gensalt()).decode()
sql("UPDATE users SET status='ACTIVE',password_hash='"+h+"' WHERE username='codex_qa_1212'")
s=requests.Session();base='http://127.0.0.1:8080/api/v1/'
ids=[]
try:
    d=s.post(base+'auth/login',json={'username':'codex_qa_1212','password':pw},timeout=20).json()['data'];s.headers['Authorization']='Bearer '+d['accessToken']
    prefix='QA_'+uuid.uuid4().hex[:8].upper()
    body=dict(code=prefix,name='QA night shift',startTime='22:00:00',endTime='06:00:00',breakMinutes=60,workCredit=1,lateGraceMinutes=15,earlyGraceMinutes=0)
    steps=[];ok=True
    for i,(key,value) in enumerate([('breakMinutes',-1),('workCredit',0),('lateGraceMinutes',-1)]):
        data={**body,'code':prefix+str(i),key:value}
        r=s.post(base+'shifts',json=data,timeout=20);steps.append({'input':{key:value},'http':r.status_code,'api_code':r.json().get('code')});ok &= r.status_code==400
        if r.status_code in [200,201]:ids.append(r.json()['data']['id'])
    r=s.post(base+'shifts',json=body,timeout=20);steps.append({'input':'valid overnight','http':r.status_code,'api_code':r.json().get('code')});ok &= r.status_code in [200,201]
    if r.status_code in [200,201]:
        ids.append(r.json()['data']['id']); dup=s.post(base+'shifts',json={**body,'code':prefix.lower()},timeout=20)
        record('TC-10-01-01-003','PASS' if dup.status_code==409 else 'FAIL',[{'input':'same code in lowercase','http':dup.status_code,'code':dup.json().get('code'),'message':dup.json().get('message')}])
        if dup.status_code in [200,201]:ids.append(dup.json()['data']['id'])
    record('TC-10-01-01-002','PASS' if ok else 'FAIL',steps)
finally:
    for rid in ids:
        r=s.delete(base+'shifts/'+rid,timeout=20)
        record('TC-10-01-01-002','CLEANUP',[{'id':rid,'http':r.status_code}])
    sql("UPDATE users SET status='LOCKED' WHERE username='codex_qa_1212'")
