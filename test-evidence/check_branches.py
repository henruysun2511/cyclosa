import bcrypt,secrets,uuid,requests,time
from run_remaining import sql,record
pw=secrets.token_hex(12)+'Aa1!';h=bcrypt.hashpw(pw.encode(),bcrypt.gensalt()).decode()
base='http://127.0.0.1:8080/api/v1/';s=requests.Session();rid=bid=None
try:
    sql("UPDATE users SET status='ACTIVE',password_hash='"+h+"' WHERE username='codex_qa_1212'")
    r=s.post(base+'auth/login',json={'username':'codex_qa_1212','password':pw},timeout=20);r.raise_for_status()
    s.headers['Authorization']='Bearer '+r.json()['data']['accessToken']
    code='QA_'+uuid.uuid4().hex[:8].upper()
    r=s.post(base+'regions',json={'companyId':'00000000-0000-0000-0000-000000000001','code':code,'name':'QA region'},timeout=20);r.raise_for_status();rid=r.json()['data']['id']
    body={'regionId':rid,'code':code,'name':'QA branch','attendanceRadiusMeters':100}
    r=s.post(base+'branches',json=body,timeout=20)
    if r.status_code!=201:
        record('TC-03-04-01-002','PARTIAL',[{'fixture_create_http':r.status_code,'code':r.json().get('code'),'message':r.json().get('message')}])
        print(r.status_code,r.json().get('code'),r.json().get('message'))
        raise SystemExit('Branch fixture could not be created')
    bid=r.json()['data']['id']
    dup=s.post(base+'branches',json=body,timeout=20)
    n=sql("select count(*) from branches where region_id='"+rid+"' and code='"+code+"' and deleted_at is null")
    record('TC-03-04-01-002','PASS' if dup.status_code==409 and n=='1' else 'FAIL',[{'http':dup.status_code,'code':dup.json().get('code'),'message':dup.json().get('message'),'matching_rows':n}])
    body={'name':'QA branch','latitude':21.0285,'longitude':105.8542,'attendanceRadiusMeters':100}
    put=s.put(base+'branches/'+bid,json=body,timeout=20);get=s.get(base+'branches/'+bid,timeout=20);d=get.json().get('data') or {}
    ok=put.status_code==200 and get.status_code==200 and all(d.get(k)==body[k] for k in ['latitude','longitude','attendanceRadiusMeters'])
    record('TC-03-05-01-001','PASS' if ok else 'FAIL',[{'update_http':put.status_code,'read_http':get.status_code,'latitude':d.get('latitude'),'longitude':d.get('longitude'),'radius':d.get('attendanceRadiusMeters'),'branch_matches':d.get('id')==bid}])
finally:
    if bid: record('TC-03-05-01-001','CLEANUP',[{'branch_delete':s.delete(base+'branches/'+bid,timeout=20).status_code}])
    if rid: record('TC-03-04-01-002','CLEANUP',[{'region_delete':s.delete(base+'regions/'+rid,timeout=20).status_code}])
    sql("UPDATE users SET status='LOCKED' WHERE username='codex_qa_1212'")
