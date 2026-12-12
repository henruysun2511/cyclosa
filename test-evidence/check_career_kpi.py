import bcrypt,secrets,requests,uuid
from run_remaining import sql,record
pw=secrets.token_hex(12)+'Aa1!';h=bcrypt.hashpw(pw.encode(),bcrypt.gensalt()).decode();base='http://127.0.0.1:8080/api/v1/';s=requests.Session();titles=[];path=kpi=None
def call(method,route,**kw):return s.request(method,base+route,timeout=20,**kw)
def data(r):r.raise_for_status();return r.json()['data']
try:
    sql("UPDATE users SET status='ACTIVE',password_hash='"+h+"' WHERE username='codex_qa_1212'")
    d=data(call('POST','auth/login',json={'username':'codex_qa_1212','password':pw}));s.headers.update({'Authorization':'Bearer '+d['accessToken'],'X-Company-Id':'00000000-0000-0000-0000-000000000001'})
    for i in [1,2]:
        d=data(call('POST','job-titles',json={'companyId':'00000000-0000-0000-0000-000000000001','code':'QA_'+uuid.uuid4().hex[:10].upper(),'name':'QA career title '+str(i)}));titles.append(d['id'])
    body={'fromJobTitleId':titles[0],'toJobTitleId':titles[1],'minExperienceYears':2,'requirements':'QA test qualification'}
    same=call('POST','career-paths',json={**body,'toJobTitleId':titles[0]})
    count=sql("select count(*) from career_paths where from_job_title_id='"+titles[0]+"' and to_job_title_id='"+titles[0]+"' and deleted_at is null")
    record('TC-13-01-02-002','PASS' if same.json().get('code')==4703 and count=='0' else 'FAIL',[{'http':same.status_code,'code':same.json().get('code'),'saved_self_edges':count}])
    r=call('POST','career-paths',json=body);path=data(r)['id'];read=data(call('GET','career-paths/'+path));graph=data(call('GET','career-paths/graph'))
    edge=any(x.get('source')==titles[0] and x.get('target')==titles[1] and x.get('minYears')==2 and x.get('requirements')==body['requirements'] for x in graph.get('edges') or [])
    record('TC-13-01-02-001','PARTIAL',[{'create_http':r.status_code,'readback_fields_match':all(read.get(k)==v for k,v in body.items()),'graph_edge_matches':edge,'note':'Graph API verified; UI diagram not opened.'}])
    duplicate=call('POST','career-paths',json=body);count=sql("select count(*) from career_paths where from_job_title_id='"+titles[0]+"' and to_job_title_id='"+titles[1]+"' and deleted_at is null")
    record('TC-13-01-02-003','PASS' if duplicate.json().get('code')==4702 and count=='1' else 'FAIL',[{'http':duplicate.status_code,'code':duplicate.json().get('code'),'edge_count':count}])
    body={'name':'QA KPI completion','unit':'%','measurementMethod':'QA completion rate','isActive':True,'weight':40}
    r=call('POST','kpis',json=body);kpi=data(r)['id'];read=data(call('GET','kpis/'+kpi))
    ok=read.get('name')==body['name'] and read.get('unit')=='%' and read.get('weight')==40
    record('TC-12-02-01-001','PASS' if ok else 'FAIL',[{'create_http':r.status_code,'criterion_matches':read.get('name')==body['name'],'unit':read.get('unit'),'expected_weight':40,'actual_weight':read.get('weight'),'response_fields':list(read),'classification':'Specification mismatch: CreateKpiRequest exposes no weight field; BA confirmation needed on whether weight belongs to KPI or review goal.'}])
finally:
    if kpi:call('DELETE','kpis/'+kpi)
    if path:call('DELETE','career-paths/'+path)
    for tid in titles:call('DELETE','job-titles/'+tid)
    sql("UPDATE users SET status='LOCKED' WHERE username='codex_qa_1212'")
