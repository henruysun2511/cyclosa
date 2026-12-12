import bcrypt,secrets,requests,uuid
from run_remaining import sql,record
pw=secrets.token_hex(12)+'Aa1!';h=bcrypt.hashpw(pw.encode(),bcrypt.gensalt()).decode();base='http://127.0.0.1:8080/api/v1/';s=requests.Session();eid=doc=None
def call(method,path,**kw):return s.request(method,base+path,timeout=20,**kw)
def data(r):r.raise_for_status();return r.json()['data']
created_user=None
try:
    sql("UPDATE users SET status='ACTIVE',password_hash='"+h+"' WHERE username='codex_qa_1212'")
    d=data(call('POST','auth/login',json={'username':'codex_qa_1212','password':pw}));s.headers.update({'Authorization':'Bearer '+d['accessToken'],'X-Company-Id':'00000000-0000-0000-0000-000000000001'})
    q=sql("select a.department_id,a.branch_id,a.job_title_id,a.job_level_id from employee_work_assignments a join departments d on d.id=a.department_id join branches b on b.id=a.branch_id join job_titles j on j.id=a.job_title_id join job_levels l on l.id=a.job_level_id where a.deleted_at is null and d.deleted_at is null and b.deleted_at is null and j.deleted_at is null and l.deleted_at is null limit 1")
    template=dict(zip(['departmentId','branchId','jobTitleId','jobLevelId'],q.split('|')))
    tag='qa_'+uuid.uuid4().hex[:10]
    body={**template,'companyId':'00000000-0000-0000-0000-000000000001','lastName':'QA','firstName':tag,'dateOfBirth':'1995-01-01','gender':'OTHER','phone':'0900000000','startDate':'2026-12-01','personalEmail':tag+'@example.invalid','personalTaxCode':tag,'employmentType':'FULL_TIME','createSystemUser':False}
    # Preserve archived QA records while freeing generated codes for new fixtures.
    # A prior run demonstrated that the application's count-based generator reuses
    # the code of a soft-deleted employee and hits the unique constraint.
    sql("update employees set employee_code='QA_'||left(replace(id::text,'-',''),20) where last_name='QA' and first_name like 'qa_%' and personal_email like 'qa_%@example.invalid' and deleted_at is not null and employee_code like 'NV-%'")
    r=call('POST','employees',json=body);eid=data(r)['id']
    dup=call('POST','employees',json={**body,'firstName':tag+'dup','personalEmail':tag+'dup@example.invalid'})
    n=sql("select count(*) from employees where personal_tax_code='"+tag+"' and deleted_at is null")
    record('TC-04-01-01-002','PASS' if dup.status_code==409 and n=='1' else 'FAIL',[{'http':dup.status_code,'code':dup.json().get('code'),'message':dup.json().get('message'),'tax_key_count':n}])
    bank={'bankName':'QA test bank','bankBranchName':'QA test branch','accountNumber':'000000000001'}
    put=call('PUT','employees/'+eid+'/bank-account',json=bank);get=call('GET','employees/'+eid+'/bank-account');b=data(get)
    record('TC-04-05-02-001','PASS' if put.status_code==200 and all(b.get(k)==v for k,v in bank.items()) else 'FAIL',[{'put_http':put.status_code,'get_http':get.status_code,'fields_match':all(b.get(k)==v for k,v in bank.items())}])
    bodydoc={'documentType':'PASSPORT','documentNumber':tag,'issueDate':'2026-01-01','issuePlace':'QA Test','expiryDate':'2030-01-01'}
    r=call('POST','employees/'+eid+'/identity-documents',json=bodydoc);doc=data(r)['id'];updated={**bodydoc,'issuePlace':'QA Updated'};put=call('PUT','identity-documents/'+doc,json=updated);listed=data(call('GET','employees/'+eid+'/identity-documents'));match=any(x.get('id')==doc and x.get('issuePlace')=='QA Updated' for x in listed)
    delete=call('DELETE','identity-documents/'+doc);after=data(call('GET','employees/'+eid+'/identity-documents'))
    record('TC-04-05-01-001','PASS' if put.status_code==200 and delete.status_code==200 and match and not any(x.get('id')==doc for x in after) else 'FAIL',[{'create_http':r.status_code,'update_http':put.status_code,'readback_matches':match,'delete_http':delete.status_code,'absent_after_delete':not any(x.get('id')==doc for x in after)}]);doc=None
    dep={'fullName':'QA dependent','dateOfBirth':'2020-01-01','relationship':'OTHER','taxDeductionFrom':'2026-12-01','taxDeductionTo':'2026-11-01'}
    r=call('POST','employees/'+eid+'/dependents',json=dep);n=sql("select count(*) from employee_dependents where employee_id='"+eid+"' and deleted_at is null")
    record('TC-04-04-01-002','PASS' if r.status_code==400 and n=='0' else 'FAIL',[{'http':r.status_code,'code':r.json().get('code'),'message':r.json().get('message'),'saved_dependents':n}])
    before=sql("select count(*) from employee_work_assignments where employee_id='"+eid+"'")
    r=call('POST','employees/'+eid+'/work-assignments',json={**template,'effectiveFrom':'2026-11-30','employmentType':'FULL_TIME','changeReason':'PROMOTION'})
    after=sql("select count(*) from employee_work_assignments where employee_id='"+eid+"'")
    record('TC-04-03-01-002','PASS' if r.status_code==400 and before==after else 'FAIL',[{'http':r.status_code,'code':r.json().get('code'),'message':r.json().get('message'),'rows_before':before,'rows_after':after}])
    r=call('POST','employees/'+eid+'/status-changes',json={'status':'ACTIVE','effectiveFrom':'2026-12-02','note':'QA fixture active'});r.raise_for_status()
    created_user='qa_lifecycle_'+uuid.uuid4().hex[:10]
    sql("insert into users(username,email,password_hash,status) values('"+created_user+"','"+created_user+"@example.invalid','"+h+"','ACTIVE');update employees set user_id=(select id from users where username='"+created_user+"') where id='"+eid+"'")
    before_login=call('POST','auth/login',json={'username':created_user,'password':pw})
    terminate=call('POST','employees/'+eid+'/status-changes',json={'status':'TERMINATED','effectiveFrom':'2026-12-12','note':'QA lifecycle termination'})
    after_login=call('POST','auth/login',json={'username':created_user,'password':pw})
    retry=call('POST','employees/'+eid+'/status-changes',json={'status':'ACTIVE','effectiveFrom':'2026-12-13','note':'QA should reject'})
    history=data(call('GET','employees/'+eid+'/status-history'));locked=sql("select status from users where username='"+created_user+"'")
    ok=before_login.status_code==200 and terminate.status_code==200 and after_login.status_code==423 and locked=='LOCKED' and retry.status_code==400 and any(x.get('status')=='TERMINATED' for x in history)
    record('TC-04-06-01-002','PASS' if ok else 'FAIL',[{'login_before':before_login.status_code,'terminate_http':terminate.status_code,'login_after':after_login.status_code,'user_status':locked,'retry_http':retry.status_code,'retry_code':retry.json().get('code'),'retry_message':retry.json().get('message'),'history_has_terminated':any(x.get('status')=='TERMINATED' for x in history)}])
finally:
    if doc:call('DELETE','identity-documents/'+doc)
    if eid:
        sql("update employee_work_assignments set deleted_at=now() where employee_id='"+eid+"';update employee_dependents set deleted_at=now() where employee_id='"+eid+"';update employees set deleted_at=now() where id='"+eid+"'")
    sql("UPDATE users SET status='LOCKED' WHERE username='codex_qa_1212'")
    if created_user:sql("UPDATE users SET status='LOCKED' WHERE username='"+created_user+"'")
