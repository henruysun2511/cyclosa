import bcrypt,secrets,uuid,requests
from run_remaining import sql,record
pw=secrets.token_hex(12)+'Aa1!';h=bcrypt.hashpw(pw.encode(),bcrypt.gensalt()).decode()
company='00000000-0000-0000-0000-000000000001';base='http://127.0.0.1:8080/api/v1/';s=requests.Session();roles=[];assignments=[]
target='codex_qa_locked_1212'
try:
    sql("UPDATE users SET status='ACTIVE',password_hash='"+h+"' WHERE username in ('codex_qa_1212','"+target+"')")
    def login(n):
        r=s.post(base+'auth/login',json={'username':n,'password':pw},timeout=20);r.raise_for_status();return {'Authorization':'Bearer '+r.json()['data']['accessToken'],'X-Company-Id':company}
    admin=login('codex_qa_1212');uid=sql("select id from users where username='"+target+"'")
    x=sql("select id from permissions where code='audit.view'");y=sql("select id from permissions where code='org.view'")
    for scope,extra in [('OWN',False),('COMPANY',True)]:
        r=s.post(base+'roles',headers=admin,json={'code':'QA_'+uuid.uuid4().hex[:10].upper(),'name':'QA scope'},timeout=20);r.raise_for_status();rid=r.json()['data']['id'];roles.append(rid)
        perms=[{'permissionId':x,'dataScope':scope}]
        if extra:perms.append({'permissionId':y,'dataScope':'COMPANY'})
        s.put(base+'roles/'+rid+'/permissions',headers=admin,json={'permissions':perms},timeout=20).raise_for_status()
        r=s.post(base+'users/'+uid+'/role-assignments',headers=admin,json={'roleId':rid,'companyId':company},timeout=20);r.raise_for_status();assignments.append(r.json()['data']['id'])
    def effective():
        r=s.get(base+'users/'+uid+'/effective-permissions',headers=admin,params={'companyId':company},timeout=20);r.raise_for_status();return {x['permissionCode']:x['highestDataScope'] for x in r.json()['data']}
    both=effective();low=login(target)
    checks={p:s.get(base+p,headers=low,timeout=20).status_code for p in ['audit-logs','regions/all?companyId='+company,'roles']}
    record('TC-02-05-01-001','PASS' if checks=={'audit-logs':200,'regions/all?companyId='+company:200,'roles':403} else 'FAIL',[{'effective_permissions':both,'endpoint_statuses':checks}])
    s.delete(base+'role-assignments/'+assignments.pop(),headers=admin,timeout=20).raise_for_status();after=effective()
    record('TC-02-05-01-002','PASS' if both.get('audit.view')=='COMPANY' and after.get('audit.view')=='OWN' else 'FAIL',[{'before':both,'after_revoke_company_role':after}])
    s.delete(base+'role-assignments/'+assignments.pop(),headers=admin,timeout=20).raise_for_status();low=login(target)
    r=s.get(base+'audit-logs',headers=low,timeout=20)
    record('TC-02-04-02-001','PASS' if r.status_code==403 else 'FAIL',[{'relogin':True,'endpoint':'audit-logs','http':r.status_code,'effective_after_revoke':effective()}])
finally:
    for aid in assignments:s.delete(base+'role-assignments/'+aid,headers=admin,timeout=20)
    for rid in roles:s.delete(base+'roles/'+rid,headers=admin,timeout=20)
    sql("UPDATE users SET status='LOCKED' WHERE username in ('codex_qa_1212','"+target+"')")
