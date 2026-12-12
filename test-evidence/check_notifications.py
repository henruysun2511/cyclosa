import bcrypt,secrets,uuid,requests
from run_remaining import sql,record
pw=secrets.token_hex(12)+'Aa1!';h=bcrypt.hashpw(pw.encode(),bcrypt.gensalt()).decode()
names=['codex_qa_1212','codex_qa_norole_1212'];s=requests.Session();base='http://127.0.0.1:8080/api/v1/'
ids=[str(uuid.uuid4()) for _ in range(3)]
try:
    sql("UPDATE users SET status='ACTIVE',password_hash='"+h+"' WHERE username in ('codex_qa_1212','codex_qa_norole_1212')")
    users={n:sql("select id from users where username='"+n+"'") for n in names}
    tokens={n:s.post(base+'auth/login',json={'username':n,'password':pw},timeout=20).json()['data']['accessToken'] for n in names}
    def call(n,method,path,**kw): return s.request(method,base+'notifications/'+path,headers={'Authorization':'Bearer '+tokens[n]},timeout=20,**kw)
    for i,nid in enumerate(ids):
        uid=users[names[0 if i<2 else 1]]
        sql("insert into notifications(id,created_at,title,content,notification_type,user_id) values('"+nid+"',now(),'QA test','QA test','SYSTEM','"+uid+"')")
    def count():return call(names[0],'GET','unread-count').json()['data']
    before=count();r=call(names[0],'POST',ids[0]+'/read');after=count();other=sql("select read_at is null from notifications where id='"+ids[1]+"'")
    record('TC-20-02-01-001','PASS' if r.status_code==200 and other=='t' and list(before.values())[0]-list(after.values())[0]==1 else 'FAIL',[{'before':before,'after':after,'read_http':r.status_code,'second_still_unread':other}])
    r=call(names[0],'POST','read-all');after=count();record('TC-20-02-01-002','PASS' if r.status_code==200 and all(v==0 for v in after.values()) else 'FAIL',[{'http':r.status_code,'unread_after':after}])
    steps=[]
    for method,path in [('POST',ids[2]+'/read'),('DELETE',ids[2])]:
        r=call(names[0],method,path);steps.append({'method':method,'http':r.status_code,'code':r.json().get('code')})
    unchanged=sql("select count(*) from notifications where id='"+ids[2]+"' and deleted_at is null and read_at is null")
    record('TC-20-02-03-001','PASS' if all(x['http'] in [403,404] for x in steps) and unchanged=='1' else 'FAIL',steps+[{'target_unchanged':unchanged}])
    r=call(names[0],'DELETE',ids[0]);n=sql("select count(*) from notifications where id='"+ids[0]+"' and deleted_at is null")
    record('TC-20-02-03-002','PASS' if r.status_code==200 and n=='0' else 'FAIL',[{'http':r.status_code,'remaining_active_rows':n}])
    r=call(names[1],'POST','broadcast',json={'title':'QA permission','content':'QA permission'})
    record('TC-20-03-01-002','PASS' if r.status_code==403 else 'FAIL',[{'http':r.status_code,'code':r.json().get('code')}])
finally:
    sql('delete from notifications where id in ('+','.join("'"+i+"'" for i in ids)+')')
    sql("UPDATE users SET status='LOCKED' WHERE username in ('codex_qa_1212','codex_qa_norole_1212')")
