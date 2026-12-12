import bcrypt,secrets,requests,uuid
from run_remaining import sql,record
pw=secrets.token_hex(12)+'Aa1!';h=bcrypt.hashpw(pw.encode(),bcrypt.gensalt()).decode();base='http://127.0.0.1:8080/api/v1/';s=requests.Session();cycle=None
def call(method,path,**kw):return s.request(method,base+path,timeout=20,**kw)
def data(r):r.raise_for_status();return r.json()['data']
try:
    sql("UPDATE users SET status='ACTIVE',password_hash='"+h+"' WHERE username='codex_qa_1212'")
    d=data(call('POST','auth/login',json={'username':'codex_qa_1212','password':pw}));s.headers.update({'Authorization':'Bearer '+d['accessToken'],'X-Company-Id':'00000000-0000-0000-0000-000000000001'})
    employees=sql("select id from employees where deleted_at is null and company_id='00000000-0000-0000-0000-000000000001' order by id limit 2").splitlines()
    cycle=data(call('POST','performance-cycles',json={'name':'QA_'+uuid.uuid4().hex[:10],'cycleType':'ANNUAL','startDate':'2026-12-01','endDate':'2026-12-31'}))['id']
    activated=call('POST','performance-cycles/'+cycle+'/activate');read=data(call('GET','performance-cycles/'+cycle))
    record('TC-12-01-03-001','PASS' if activated.status_code==200 and read.get('status')=='ACTIVE' else 'FAIL',[{'activate_http':activated.status_code,'read_status':read.get('status'),'start':read.get('startDate'),'end':read.get('endDate')}])
    init=call('POST','performance-cycles/'+cycle+'/reviews',json={'employeeIds':employees});init.raise_for_status()
    rows=sql("select employee_id,id from performance_reviews where cycle_id='"+cycle+"' order by employee_id").splitlines();reviews={x.split('|')[0]:x.split('|')[1] for x in rows}
    duplicate=call('POST','performance-cycles/'+cycle+'/reviews',json={'employeeIds':employees})
    n=sql("select count(*) from performance_reviews where cycle_id='"+cycle+"'")
    details=[data(call('GET','performance-reviews/'+rid)) for rid in reviews.values()]
    mapping_ok=set(reviews)==set(employees) and all(d.get('employeeId') in employees and d.get('cycleId')==cycle for d in details)
    managers_ok=True
    for detail in details:
        expected=sql("select coalesce(manager_employee_id::text,'') from employee_work_assignments where employee_id='"+detail['employeeId']+"' and deleted_at is null and effective_from<='2026-12-12' order by effective_from desc limit 1") or None
        managers_ok &= detail.get('managerEmployeeId')==expected
    record('TC-12-03-01-001','PASS' if mapping_ok and managers_ok and n=='2' else 'FAIL',[{'init_http':init.status_code,'repeat_init_http':duplicate.status_code,'reviews_after_repeat':n,'employee_cycle_mapping_matches':mapping_ok,'manager_matches_latest_effective_assignment':managers_ok}])
    a,b=[reviews[e] for e in employees]
    def goal(rid,name,weight):return data(call('POST','performance-reviews/'+rid+'/goals',json={'name':name,'weight':weight,'targetValue':100}))['id']
    g80=goal(b,'QA 80 percent',80);g20=goal(b,'QA 20 percent',20)
    over=call('POST','performance-reviews/'+b+'/goals',json={'name':'QA rejected extra percent','weight':1,'targetValue':100});bd=data(call('GET','performance-reviews/'+b))
    record('TC-12-04-01-002','PASS' if over.status_code==400 and len(bd.get('goals') or [])==2 and bd.get('totalWeight')==100 else 'FAIL',[{'over_limit_http':over.status_code,'over_limit_code':over.json().get('code'),'total_weight_after':bd.get('totalWeight'),'goal_count':len(bd.get('goals') or [])}])
    ga=goal(a,'QA 40 percent',40);gb=goal(a,'QA 60 percent',60)
    call('PUT','performance-reviews/'+a+'/self-assessment',json={'goalScores':[{'goalId':ga,'selfScore':3},{'goalId':gb,'selfScore':5}]}).raise_for_status()
    call('PUT','performance-reviews/'+a+'/manager-assessment',json={'goalScores':[{'goalId':ga,'managerScore':4}]}).raise_for_status()
    preview=data(call('GET','performance-reviews/'+a+'/score-preview'))
    score=preview.get('calculatedScore')
    record('TC-12-07-01-001','PASS' if score==4.6 else 'FAIL',[{'weights':[40,60],'self_scores':[3,5],'manager_scores':[4,None],'expected_score':4.6,'actual_preview':preview}])
    missing=call('POST','performance-reviews/'+a+'/manager-assessment/submit')
    call('PUT','performance-reviews/'+a+'/manager-assessment',json={'goalScores':[{'goalId':ga,'managerScore':4},{'goalId':gb,'managerScore':5}]}).raise_for_status()
    submitted=call('POST','performance-reviews/'+a+'/manager-assessment/submit');sd=submitted.json().get('data') or {}
    record('TC-12-06-01-002','PASS' if missing.status_code==400 and submitted.status_code==200 and sd.get('status')=='MANAGER_REVIEWED' else 'FAIL',[{'missing_score_http':missing.status_code,'missing_code':missing.json().get('code'),'complete_http':submitted.status_code,'status_after_complete':sd.get('status')}])
    finalized=call('POST','performance-reviews/'+a+'/finalize');fd=finalized.json().get('data') or {};again=call('POST','performance-reviews/'+a+'/finalize');read=data(call('GET','performance-reviews/'+a))
    record('TC-12-07-02-001','PASS' if finalized.status_code==200 and fd.get('status')=='FINALIZED' and again.status_code==400 and read.get('finalScore')==fd.get('finalScore') else 'FAIL',[{'first_finalize_http':finalized.status_code,'repeat_finalize_http':again.status_code,'repeat_code':again.json().get('code'),'final_score_before':fd.get('finalScore'),'final_score_after':read.get('finalScore')}])
finally:
    if cycle:
        sql("delete from performance_goals where review_id in (select id from performance_reviews where cycle_id='"+cycle+"');delete from performance_reviews where cycle_id='"+cycle+"'")
        cleanup=call('DELETE','performance-cycles/'+cycle)
        if cleanup.status_code!=200:sql("update performance_cycles set deleted_at=now() where id='"+cycle+"'")
    sql("UPDATE users SET status='LOCKED' WHERE username='codex_qa_1212'")
