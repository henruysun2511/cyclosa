import bcrypt,secrets,uuid,requests
from run_remaining import sql,record
pw=secrets.token_hex(12)+'Aa1!';h=bcrypt.hashpw(pw.encode(),bcrypt.gensalt()).decode();base='http://127.0.0.1:8080/api/v1/';s=requests.Session();company=period=component=assignment=None
def call(method,path,**kw):return s.request(method,base+path,timeout=20,**kw)
def data(r):r.raise_for_status();return r.json()['data']
try:
    sql("UPDATE users SET status='ACTIVE',password_hash='"+h+"' WHERE username in ('codex_qa_1212','codex_qa_locked_1212')")
    d=data(call('POST','auth/login',json={'username':'codex_qa_1212','password':pw}));admin={'Authorization':'Bearer '+d['accessToken'],'X-Company-Id':'00000000-0000-0000-0000-000000000001'}
    employee=sql("select id from employees where deleted_at is null and company_id='00000000-0000-0000-0000-000000000001' limit 1")
    leave=sql("select id from leave_types where deleted_at is null limit 1")
    r=call('POST','leave-requests/preview',headers=admin,json={'employeeId':employee,'leaveTypeId':leave,'startDate':'2026-12-14','endDate':'2026-12-15','dayPortion':'MORNING'})
    record('TC-08-06-01-002','PASS' if r.status_code==400 and r.json().get('code')==1710 else 'PARTIAL',[{'http':r.status_code,'code':r.json().get('code'),'message':r.json().get('message'),'operation':'preview only; no leave request created'}])
    code='QA_'+uuid.uuid4().hex[:10].upper();company=data(call('POST','companies',headers=admin,json={'code':code,'name':'QA payroll company'}))['id']
    uid=sql("select id from users where username='codex_qa_locked_1212'");rid=sql("select id from roles where code='PAYROLL_ACCOUNTANT'")
    assignment=data(call('POST','users/'+uid+'/role-assignments',headers=admin,json={'roleId':rid,'companyId':company}))['id']
    d=data(call('POST','auth/login',json={'username':'codex_qa_locked_1212','password':pw}));payroll={'Authorization':'Bearer '+d['accessToken'],'X-Company-Id':company}
    body={'code':code,'name':'QA December 2026','startDate':'2026-12-01','endDate':'2026-12-31','plannedPaymentDate':'2027-01-05','standardWorkDays':22}
    r=call('POST','payroll-periods',headers=payroll,json=body)
    if r.status_code!=201:
        record('TC-11-04-02-002','FAIL',[{'create_http':r.status_code,'code':r.json().get('code'),'message':r.json().get('message'),'request':body,'actor_role':'PAYROLL_ACCOUNTANT','company_fixture':'new company; no existing December period','backend_log':'timesheet_period_id violates NOT NULL; request DTO permits omitted timesheetPeriodId'}])
    else:
        period=data(r)['id'];read=data(call('GET','payroll-periods/'+period,headers=payroll))
        ok=all(str(read.get(k))==str(v) for k,v in body.items() if k!='standardWorkDays') and float(read.get('standardWorkDays',0))==22 and read.get('status')=='OPEN'
        record('TC-11-04-02-002','PASS' if ok else 'FAIL',[{'create_http':r.status_code,'readback_matches':ok,'status':read.get('status'),'company_db_matches':sql("select company_id from payroll_periods where id='"+period+"'")==company}])
    body={'code':code,'name':'QA allowance','category':'ALLOWANCE','frequency':'RECURRING','defaultAmount':500000,'isTaxable':True,'isInsuranceBase':False,'isActive':True}
    r=call('POST','salary-components',headers=payroll,json=body);component=data(r)['id'];read=data(call('GET','salary-components/'+component,headers=payroll))
    record('TC-11-01-01-001','PARTIAL',[{'create_http':r.status_code,'readback_all_fields_match':all(read.get(k)==v for k,v in body.items()),'note':'Created/read back as PAYROLL_ACCOUNTANT. Component was not used in a payroll calculation, so final availability in calculation remains unverified.'}])
finally:
    if component:call('DELETE','salary-components/'+component,headers=payroll)
    if period:call('DELETE','payroll-periods/'+period,headers=payroll)
    if assignment:call('DELETE','role-assignments/'+assignment,headers=admin)
    if company:call('DELETE','companies/'+company,headers=admin)
    sql("UPDATE users SET status='LOCKED' WHERE username in ('codex_qa_1212','codex_qa_locked_1212')")
