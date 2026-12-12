import json, secrets, subprocess, uuid
from datetime import datetime, timezone, timedelta
from pathlib import Path
import bcrypt, requests

ROOT = Path(__file__).resolve().parent.parent
RESULTS = ROOT / 'test-evidence' / 'remaining-results.json'

def sql(command):
    r = subprocess.run(['docker','exec','-i','cyclosa-postgres','psql','-v','ON_ERROR_STOP=1','-U','postgres','-d','cyclosa_db','-At'],input=command,text=True,capture_output=True,check=True)
    return r.stdout.strip()

def record(tc, status, steps):
    rows = json.loads(RESULTS.read_text(encoding='utf-8')) if RESULTS.exists() else []
    rows.append(dict(tc=tc,status=status,steps=steps,run_at=datetime.now(timezone(timedelta(hours=7))).isoformat(),runtime='Docker cyclosa-be profile=docker'))
    RESULTS.write_text(json.dumps(rows,ensure_ascii=False,indent=2),encoding='utf-8')

def main():
    password = secrets.token_hex(15)+'Aa1!'
    hashed = bcrypt.hashpw(password.encode(),bcrypt.gensalt()).decode()
    sql("UPDATE users SET status='ACTIVE',password_hash='"+hashed+"' WHERE username='codex_qa_1212';")
    session = requests.Session()
    base = 'http://127.0.0.1:8080/api/v1/'
    try:
        login = session.post(base+'auth/login',json=dict(username='codex_qa_1212',password=password),timeout=20)
        login.raise_for_status()
        session.headers['Authorization']='Bearer '+login.json()['data']['accessToken']
        for endpoint,tc in [('regions','TC-03-07-01-001'),('cost-centers','TC-03-08-01-001')]:
            steps=[]; rid=None
            try:
                code='QA_'+uuid.uuid4().hex[:10].upper()
                body=dict(companyId='00000000-0000-0000-0000-000000000001',code=code,name='QA lifecycle')
                r=session.post(base+endpoint,json=body,timeout=20)
                steps.append(dict(action='create',http=r.status_code,code=r.json().get('code')))
                assert r.status_code==201, steps
                rid=r.json()['data']['id']
                r=session.put(base+endpoint+'/'+rid,json=dict(name='QA updated',description='updated'),timeout=20)
                steps.append(dict(action='update',http=r.status_code))
                assert r.status_code==200
                r=session.get(base+endpoint+'/'+rid,timeout=20);d=r.json().get('data') or {}
                steps.append(dict(action='readback',http=r.status_code,name=d.get('name'),code=d.get('code')))
                assert r.status_code==200 and d.get('name')=='QA updated' and d.get('code')==code
                record(tc,'PASS',steps)
            except Exception as e:
                steps.append(dict(error=str(e)))
                record(tc,'FAIL',steps)
            finally:
                if rid:
                    r=session.delete(base+endpoint+'/'+rid,timeout=20)
                    record(tc,'CLEANUP', [dict(http=r.status_code)])
    finally:
        sql("UPDATE users SET status='LOCKED' WHERE username='codex_qa_1212';")

if __name__=='__main__': main()
