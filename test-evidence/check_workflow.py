import bcrypt,secrets,uuid,requests
from run_remaining import sql,record
pw=secrets.token_hex(12)+'Aa1!';h=bcrypt.hashpw(pw.encode(),bcrypt.gensalt()).decode();base='http://127.0.0.1:8080/api/v1/';s=requests.Session();company=definition=None;requests_created=[]
def call(method,path,actor,**kw):return s.request(method,base+path,headers=actor,timeout=20,**kw)
def data(r):r.raise_for_status();return r.json()['data']
try:
    sql("UPDATE users SET status='ACTIVE',password_hash='"+h+"' WHERE username in ('codex_qa_1212','codex_qa_norole_1212')")
    def login(n):return {'Authorization':'Bearer '+data(s.post(base+'auth/login',json={'username':n,'password':pw},timeout=20))['accessToken']}
    admin=login('codex_qa_1212');low=login('codex_qa_norole_1212');code='QA_'+uuid.uuid4().hex[:10].upper()
    company=data(call('POST','companies',admin,json={'code':code,'name':'QA workflow company'}))['id'];admin['X-Company-Id']=company;low['X-Company-Id']=company
    employee=sql("select id from employees where deleted_at is null limit 1")
    def submit(amount=None):
        body={'companyId':company,'requestType':'RECRUITMENT_REQUEST','referenceId':str(uuid.uuid4()),'title':'QA workflow test','requesterEmployeeId':employee}
        if amount is not None:body['requestAmount']=amount
        r=call('POST','workflow-requests',admin,json=body);d=data(r)
        if d.get('id'):requests_created.append(d['id'])
        return r,d,body
    r,d,body=submit();record('TC-09-02-05-001','PASS' if d.get('overallStatus')=='APPROVED' and d.get('steps')==[] else 'FAIL',[{'http':r.status_code,'status':d.get('overallStatus'),'steps':len(d.get('steps') or [])}])
    definition=data(call('POST','workflow-definitions',admin,json={'companyId':company,'requestType':'RECRUITMENT_REQUEST','name':'QA workflow','steps':[{'stepOrder':i,'stepName':'QA step '+str(i),'approverType':'SPECIFIC_EMPLOYEE','approverEmployeeId':employee,'conditionType':'ALWAYS'} for i in [1,2]]}))['id']
    call('POST','workflow-definitions/'+definition+'/activate',admin).raise_for_status()
    r,d,body=submit();rid=d['id'];steps=sorted(d['steps'],key=lambda x:x['stepOrder']);sid=steps[0]['id']
    reads=[]
    for path in ['workflow-requests/'+rid,'workflow-requests/by-reference?requestType=RECRUITMENT_REQUEST&referenceId='+body['referenceId']]:
        rr=call('GET',path,low);reads.append({'path_type':'id' if '?' not in path else 'reference','http':rr.status_code,'data_returned':rr.json().get('data') is not None})
    record('TC-09-05-02-001','PASS' if all(x['http'] in [403,404] for x in reads) else 'FAIL',reads)
    approve=call('POST','workflow-requests/'+rid+'/steps/'+sid+'/approve',low,json={'comment':'QA unauthorized approver test'})
    record('TC-09-02-01-004','PASS' if approve.status_code==403 else 'FAIL',[{'actor':'authenticated QA without linked employee or workflow admin permission','http':approve.status_code,'code':approve.json().get('code'),'request_status':(approve.json().get('data') or {}).get('overallStatus')}])
    r,d,body=submit();rid=d['id'];sid=sorted(d['steps'],key=lambda x:x['stepOrder'])[0]['id']
    four=call('POST','workflow-requests/'+rid+'/steps/'+sid+'/reject',admin,json={'comment':'abcd'})
    five=call('POST','workflow-requests/'+rid+'/steps/'+sid+'/reject',admin,json={'comment':'abcde'});fd=five.json().get('data') or {}
    skip=sum(x.get('decision')=='SKIPPED' for x in fd.get('steps') or [])
    record('TC-09-02-03-002','PASS' if four.json().get('code')==1907 and five.status_code==200 and fd.get('overallStatus')=='REJECTED' and skip==1 else 'FAIL',[{'four_char_http':four.status_code,'four_char_code':four.json().get('code'),'five_char_http':five.status_code,'five_char_status':fd.get('overallStatus'),'skipped_steps':skip}])
    r,d,body=submit();rid=d['id'];sid=sorted(d['steps'],key=lambda x:x['stepOrder'])[0]['id']
    cancelled=call('POST','workflow-requests/'+rid+'/cancel',admin,json={'reason':'QA cancellation'})
    retry=call('POST','workflow-requests/'+rid+'/steps/'+sid+'/approve',admin,json={})
    record('TC-09-02-04-001','PASS' if cancelled.status_code==200 and retry.status_code==400 and retry.json().get('code')==1908 else 'FAIL',[{'cancel_http':cancelled.status_code,'approve_after_cancel_http':retry.status_code,'approve_after_cancel_code':retry.json().get('code')}])
    r,d,body=submit();rid=d['id'];st=sorted(d['steps'],key=lambda x:x['stepOrder'])
    early=call('POST','workflow-requests/'+rid+'/steps/'+st[1]['id']+'/approve',admin,json={})
    first=call('POST','workflow-requests/'+rid+'/steps/'+st[0]['id']+'/approve',admin,json={});first.raise_for_status()
    repeat=call('POST','workflow-requests/'+rid+'/steps/'+st[0]['id']+'/approve',admin,json={})
    record('TC-09-02-01-003','PASS' if early.json().get('code')==repeat.json().get('code')==1905 else 'FAIL',[{'future_step_http':early.status_code,'future_step_code':early.json().get('code'),'repeat_step_http':repeat.status_code,'repeat_step_code':repeat.json().get('code')}])
    r,d,body=submit();rid=d['id'];before=sql("select cancelled_at is null from workflow_requests where id='"+rid+"'")
    othercancel=call('POST','workflow-requests/'+rid+'/cancel',low,json={'reason':'QA unauthorized cancel test'})
    after=sql("select cancelled_at is null from workflow_requests where id='"+rid+"'")
    record('TC-09-02-04-002','PASS' if othercancel.status_code in [403,404] and before==after else 'FAIL',[{'http':othercancel.status_code,'uncancelled_before':before,'uncancelled_after':after}])
    updated_steps=[{'stepOrder':i,'stepName':'QA updated step '+str(i),'approverType':'SPECIFIC_EMPLOYEE','approverEmployeeId':employee,'conditionType':'ALWAYS'} for i in [1,2]]
    updated=call('PUT','workflow-definitions/'+definition,admin,json={'name':'QA updated workflow','steps':updated_steps})
    read=data(call('GET','workflow-definitions/'+definition,admin));r,new,body=submit()
    names=sorted(x['stepName'] for x in new.get('steps') or [])
    record('TC-09-03-03-001','PASS' if updated.status_code==200 and read.get('name')=='QA updated workflow' and names==sorted(x['stepName'] for x in updated_steps) else 'FAIL',[{'update_http':updated.status_code,'read_name':read.get('name'),'new_request_step_names':names}])
    conditional=[{**updated_steps[0],'conditionType':'AMOUNT_ABOVE_THRESHOLD','conditionThreshold':100},updated_steps[1]]
    call('PUT','workflow-definitions/'+definition,admin,json={'name':'QA conditional workflow','steps':conditional}).raise_for_status()
    r,conditioned,body=submit(10);cs=sorted(conditioned['steps'],key=lambda x:x['stepOrder'])
    record('TC-09-02-05-002','PASS' if cs[0].get('decision')=='SKIPPED' and not cs[0].get('isCurrent') and cs[1].get('isCurrent') else 'FAIL',[{'amount':10,'threshold':100,'first_decision':cs[0].get('decision'),'first_current':cs[0].get('isCurrent'),'second_current':cs[1].get('isCurrent')}])
    deactivated=call('POST','workflow-definitions/'+definition+'/deactivate',admin);r,auto,body=submit()
    record('TC-09-03-04-001','PASS' if deactivated.status_code==200 and auto.get('overallStatus')=='APPROVED' and not auto.get('steps') else 'FAIL',[{'deactivate_http':deactivated.status_code,'new_request_status':auto.get('overallStatus'),'new_request_step_count':len(auto.get('steps') or [])}])
    count_query="select count(*) from workflow_requests where definition_id='"+definition+"'"
    before=sql(count_query);deleted=call('DELETE','workflow-definitions/'+definition,admin);after=sql(count_query)
    record('TC-09-03-05-001','PASS' if before==after and int(before)>0 else 'FAIL',[{'delete_http':deleted.status_code,'linked_requests_before':before,'linked_requests_after':after}])
finally:
    for rid in requests_created:
        sql("delete from notifications where action_url like '%"+rid+"%';delete from workflow_request_steps where request_id='"+rid+"';delete from workflow_requests where id='"+rid+"'")
    if definition:
        call('POST','workflow-definitions/'+definition+'/deactivate',admin)
        call('DELETE','workflow-definitions/'+definition,admin)
    if company:call('DELETE','companies/'+company,admin)
    sql("UPDATE users SET status='LOCKED' WHERE username in ('codex_qa_1212','codex_qa_norole_1212')")
