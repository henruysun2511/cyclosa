import bcrypt,secrets,subprocess,requests
from run_remaining import sql,record
name='codex_qa_locked_1212';email='codex_qa_locked_1212@example.invalid'
pw=secrets.token_hex(12)+'Aa1!';new=secrets.token_hex(12)+'Bb2!';h=bcrypt.hashpw(pw.encode(),bcrypt.gensalt()).decode()
base='http://127.0.0.1:8080/api/v1/auth/';s=requests.Session()
def redis(*args):
    return subprocess.run(['docker','exec','cyclosa-redis','redis-cli','--raw']+list(args),capture_output=True,text=True,check=True).stdout.strip()
key='auth:otp:'+email;attempt='auth:otp_attempts:'+email
def body(otp,password):return dict(email=email,otp=otp,newPassword=password,confirmPassword=password)
try:
    sql("UPDATE users SET status='ACTIVE',password_hash='"+h+"' WHERE username='"+name+"'")
    redis('DEL',key,attempt)
    request=s.post(base+'forgot-password',json={'email':email},timeout=20)
    otp=redis('GET',key)
    if len(otp)!=6 or not otp.isdigit():
        for tc in ['TC-01-03-01-003','TC-01-03-01-004']:record(tc,'PARTIAL',[{'otp_request_http':request.status_code,'otp_available':False}])
    else:
        r=s.post(base+'reset-password',json=body(otp,pw),timeout=20)
        unchanged=sql("select password_hash from users where username='"+name+"'")==h
        record('TC-01-03-01-004','PASS' if r.status_code==400 and unchanged else 'FAIL',[{'http':r.status_code,'code':r.json().get('code'),'message':r.json().get('message'),'password_unchanged':unchanged,'otp_obtained_from':'Redis fixture after forgot-password request; email delivery not verified'}])
        steps=[]
        wrong='000000' if otp!='000000' else '999999'
        for i in range(5):
            r=s.post(base+'reset-password',json=body(wrong,new),timeout=20)
            steps.append({'attempt':i+1,'http':r.status_code,'code':r.json().get('code'),'message':r.json().get('message')})
        r=s.post(base+'reset-password',json=body(otp,new),timeout=20)
        steps.append({'attempt':'correct after five failures','http':r.status_code,'code':r.json().get('code'),'message':r.json().get('message')})
        unchanged=sql("select password_hash from users where username='"+name+"'")==h
        ok=steps[-1]['code']==steps[-2]['code']==1014 and steps[-1]['http']==429 and unchanged
        record('TC-01-03-01-003','PASS' if ok else 'FAIL',steps+[{'password_unchanged':unchanged}])
finally:
    redis('DEL',key,attempt)
    sql("UPDATE users SET status='LOCKED' WHERE username='"+name+"'")
