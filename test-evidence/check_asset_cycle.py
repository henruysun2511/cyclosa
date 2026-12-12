import bcrypt,secrets,uuid,requests
from run_remaining import sql,record
pw=secrets.token_hex(12)+'Aa1!';h=bcrypt.hashpw(pw.encode(),bcrypt.gensalt()).decode();base='http://127.0.0.1:8080/api/v1/';s=requests.Session();cat=asset=active=None
def call(method,path,**kw):return s.request(method,base+path,timeout=20,**kw)
def data(r):r.raise_for_status();return r.json()['data']
try:
    sql("UPDATE users SET status='ACTIVE',password_hash='"+h+"' WHERE username='codex_qa_1212'")
    d=data(call('POST','auth/login',json={'username':'codex_qa_1212','password':pw}));s.headers.update({'Authorization':'Bearer '+d['accessToken'],'X-Company-Id':'00000000-0000-0000-0000-000000000001'})
    emps=sql("select id from employees where deleted_at is null and company_id='00000000-0000-0000-0000-000000000001' order by id limit 2").splitlines()
    code='QA_'+uuid.uuid4().hex[:10].upper();r=call('POST','asset-categories',json={'code':code,'name':'QA category'});cat=data(r)['id']
    update=call('PUT','asset-categories/'+cat,json={'code':code,'name':'QA category updated','description':'QA'});read=data(call('GET','asset-categories/'+cat))
    record('TC-19-05-01-001','PASS' if update.status_code==200 and read.get('name')=='QA category updated' else 'FAIL',[{'create_http':r.status_code,'update_http':update.status_code,'read_name':read.get('name')}])
    r=call('POST','assets',json={'assetCode':code,'categoryId':cat,'name':'QA asset','conditionStatus':'GOOD'});asset=data(r)['id'];read=data(call('GET','assets/'+asset))
    record('TC-19-03-01-001','PASS' if read.get('assetCode')==code and read.get('status')=='AVAILABLE' else 'FAIL',[{'http':r.status_code,'status':read.get('status'),'asset_code_matches':read.get('assetCode')==code}])
    r=call('PUT','assets/'+asset,json={'categoryId':cat,'name':'QA asset updated','conditionStatus':'GOOD','status':'AVAILABLE'});read=data(call('GET','assets/'+asset))
    record('TC-19-03-02-001','PASS' if r.status_code==200 and read.get('name')=='QA asset updated' else 'FAIL',[{'update_http':r.status_code,'name':read.get('name')}])
    r=call('POST','assets/'+asset+'/assign',json={'employeeId':emps[0],'assignedAt':'2026-12-12T10:00:00','conditionOnAssign':'GOOD'});active=data(r)['id'];read=data(call('GET','assets/'+asset))
    record('TC-19-01-01-001','PARTIAL',[{'API_http':r.status_code,'status':read.get('status'),'recipient_matches':read.get('currentEmployeeId')==emps[0],'note':'API performed; UI steps pending'}])
    dup=call('POST','assets/'+asset+'/assign',json={'employeeId':emps[1],'assignedAt':'2026-12-12T10:05:00','conditionOnAssign':'GOOD'});read=data(call('GET','assets/'+asset))
    record('TC-19-01-01-002','PARTIAL',[{'http':dup.status_code,'code':dup.json().get('code'),'recipient_unchanged':read.get('currentEmployeeId')==emps[0],'note':'API checked; UI pending'}])
    ret=call('POST','asset-assignments/'+active+'/return',json={'returnedAt':'2026-12-12T11:00:00','conditionOnReturn':'GOOD'});ret.raise_for_status();active=None
    record('TC-19-01-02-001','PARTIAL',[{'return_http':ret.status_code,'after':data(call('GET','assets/'+asset)).get('status'),'note':'API performed; UI steps pending'}])
    r=call('POST','assets/'+asset+'/assign',json={'employeeId':emps[1],'assignedAt':'2026-12-12T12:00:00','conditionOnAssign':'GOOD'});active=data(r)['id'];read=data(call('GET','assets/'+asset));hist=data(call('GET','asset-assignments/history/'+asset))
    record('TC-19-01-01-003','PARTIAL',[{'http':r.status_code,'new_recipient':read.get('currentEmployeeId')==emps[1],'history_count':len(hist),'note':'API performed; UI steps pending'}])
    history_ok=len(hist)==2 and {x['employeeId'] for x in hist}==set(emps) and sum(x.get('returnedAt') is not None for x in hist)==1 and read.get('currentEmployeeId')==emps[1]
    record('TC-19-04-01-001','PASS' if history_ok else 'FAIL',[{'history_count':len(hist),'distinct_recipients':len({x['employeeId'] for x in hist}),'closed_assignments':sum(x.get('returnedAt') is not None for x in hist),'current_matches_second':read.get('currentEmployeeId')==emps[1]}])
    ret=call('POST','asset-assignments/'+active+'/return',json={'returnedAt':'2026-12-12T13:00:00','conditionOnReturn':'DAMAGED'});ret.raise_for_status();active=None;read=data(call('GET','assets/'+asset));hist=data(call('GET','asset-assignments/history/'+asset))
    record('TC-19-01-02-002','PASS' if read.get('status') in ['DAMAGED','IN_REPAIR'] and sum(x.get('conditionOnReturn')=='DAMAGED' for x in hist)==1 else 'FAIL',[{'return_http':ret.status_code,'status':read.get('status'),'damaged_return_history_count':sum(x.get('conditionOnReturn')=='DAMAGED' for x in hist)}])
    r=call('DELETE','asset-categories/'+cat);orphan=sql("select count(*) from assets a join asset_categories c on a.asset_category_id=c.id where a.id='"+asset+"' and a.deleted_at is null and c.deleted_at is not null")
    record('TC-19-05-02-001','PASS' if orphan=='0' else 'FAIL',[{'delete_http':r.status_code,'active_assets_with_deleted_category':orphan}])
    fingerprint_query="select count(*),md5(coalesce(string_agg(row_to_json(t)::text,'' order by id),'')) from asset_assignments t where asset_id='"+asset+"'"
    before_hash=sql(fingerprint_query)
    r=call('DELETE','assets/'+asset);histresponse=call('GET','asset-assignments/history/'+asset);after_hash=sql(fingerprint_query)
    record('TC-19-03-03-001','PASS' if before_hash==after_hash else 'FAIL',[{'delete_http':r.status_code,'history_api_http_after_soft_delete':histresponse.status_code,'history_row_count_and_hash_before':before_hash,'history_row_count_and_hash_after':after_hash}])
finally:
    if active:call('POST','asset-assignments/'+active+'/return',json={'returnedAt':'2026-12-12T14:00:00','conditionOnReturn':'GOOD'})
    if asset:call('DELETE','assets/'+asset)
    if cat:call('DELETE','asset-categories/'+cat)
    sql("UPDATE users SET status='LOCKED' WHERE username='codex_qa_1212'")
