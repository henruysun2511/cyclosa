import bcrypt,secrets,requests,uuid
from run_remaining import sql,record
pw=secrets.token_hex(12)+'Aa1!';h=bcrypt.hashpw(pw.encode(),bcrypt.gensalt()).decode();base='http://127.0.0.1:8080/api/v1/';s=requests.Session();regions=[];bid=None
try:
    sql("UPDATE users SET status='ACTIVE',password_hash='"+h+"' WHERE username='codex_qa_1212'")
    d=s.post(base+'auth/login',json={'username':'codex_qa_1212','password':pw},timeout=20).json()['data'];s.headers['Authorization']='Bearer '+d['accessToken']
    for i in range(2):
        r=s.post(base+'regions',json={'companyId':'00000000-0000-0000-0000-000000000001','code':'QA_'+uuid.uuid4().hex[:10].upper(),'name':'QA region deletion'},timeout=20);r.raise_for_status();regions.append(r.json()['data']['id'])
    r=s.post(base+'branches',json={'regionId':regions[0],'code':'QA_'+uuid.uuid4().hex[:10].upper(),'name':'QA child branch','attendanceRadiusMeters':100},timeout=20);r.raise_for_status();bid=r.json()['data']['id']
    steps=[]
    for rid in regions:
        r=s.delete(base+'regions/'+rid,timeout=20);steps.append({'has_child':rid==regions[0],'http':r.status_code,'code':r.json().get('code')})
    orphan=sql("select count(*) from branches b join regions r on r.id=b.region_id where b.id='"+bid+"' and b.deleted_at is null and r.deleted_at is not null")
    empty_gone=sql("select count(*) from regions where id='"+regions[1]+"' and deleted_at is null")
    record('TC-03-07-02-001','PASS' if orphan=='0' and empty_gone=='0' else 'FAIL',steps+[{'active_child_with_deleted_parent':orphan,'empty_region_remaining':empty_gone}])
finally:
    if bid:s.delete(base+'branches/'+bid,timeout=20)
    for rid in regions:s.delete(base+'regions/'+rid,timeout=20)
    sql("UPDATE users SET status='LOCKED' WHERE username='codex_qa_1212'")
