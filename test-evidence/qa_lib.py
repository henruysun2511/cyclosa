"""Shared helpers for CYCLOSA QA session 2.

Each module script records results to its own JSON file (QA_RESULTS env or
test-evidence/session2/results-<script>.json) so modules can run independently.
"""
import json
import os
import secrets
import subprocess
import uuid
from datetime import datetime, timedelta, timezone
from pathlib import Path

import bcrypt
import requests

ROOT = Path(__file__).resolve().parent.parent
EVIDENCE = ROOT / 'test-evidence'
BASE = 'http://127.0.0.1:8080/api/v1/'
DEFAULT_COMPANY = '00000000-0000-0000-0000-000000000001'
DB = 'cyclosa_db'
PSQL = ['docker', 'exec', '-i', 'cyclosa-postgres', 'psql', '-v', 'ON_ERROR_STOP=1', '-U', 'postgres', '-d', DB, '-At']


def sql(command):
    r = subprocess.run(PSQL, input=command, text=True, capture_output=True)
    if r.returncode != 0:
        raise RuntimeError(r.stderr.strip())
    return r.stdout.strip()


def scalar(command):
    return sql(command)


def sql_json(command):
    out = sql(command)
    return json.loads(out) if out else None


def uniq(prefix='QA'):
    return f"{prefix}_{uuid.uuid4().hex[:10].upper()}"


def ensure_user(username, password='Qa@2026test', role_code='SUPER_ADMIN', company_id=DEFAULT_COMPANY,
                status='ACTIVE', employee_id=None):
    """Create or reset a dedicated QA user and role assignment. Returns user id."""
    hashed = bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()
    uid = scalar(f"select id from users where username='{username}'")
    if not uid:
        uid = str(uuid.uuid4())
        sql("insert into users(id,username,email,password_hash,status,created_at) values "
            f"('{uid}','{username}','{username}@example.invalid','{hashed}','{status}',now())")
    else:
        sql(f"update users set status='{status}',password_hash='{hashed}',deleted=false,deleted_at=null where id='{uid}'")
    if role_code:
        rid = scalar(f"select id from roles where code='{role_code}' and deleted_at is null and deleted=false")
        if rid:
            sql("insert into user_role_assignments(user_id,role_id,company_id,created_at) values "
                f"('{uid}','{rid}','{company_id}',now()) on conflict (user_id,role_id,company_id) do nothing")
    if employee_id:
        sql(f"update employees set user_id='{uid}' where id='{employee_id}'")
    return uid


def reset_password(username, password='Qa@2026test'):
    hashed = bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()
    sql(f"update users set status='ACTIVE',password_hash='{hashed}',deleted=false,deleted_at=null where username='{username}'")


class Api:
    def __init__(self, username='admin', password='Qa@2026test', company_id=DEFAULT_COMPANY):
        self.username = username
        self.password = password
        self.company_id = company_id
        self.s = requests.Session()
        self.s.headers['X-Company-Id'] = company_id
        self.token = None

    def login(self):
        r = self.s.post(BASE + 'auth/login', json={'username': self.username, 'password': self.password}, timeout=30)
        if r.status_code != 200:
            raise RuntimeError(f'login {self.username} failed: {r.status_code} {r.text[:300]}')
        self.token = r.json()['data']['accessToken']
        self.s.headers['Authorization'] = 'Bearer ' + self.token
        return self

    def get(self, path, **kw):
        return self.s.get(BASE + path, timeout=30, **kw)

    def post(self, path, **kw):
        return self.s.post(BASE + path, timeout=30, **kw)

    def put(self, path, **kw):
        return self.s.put(BASE + path, timeout=30, **kw)

    def patch(self, path, **kw):
        return self.s.patch(BASE + path, timeout=30, **kw)

    def delete(self, path, **kw):
        return self.s.delete(BASE + path, timeout=30, **kw)


def body(r):
    try:
        return r.json()
    except Exception:
        return {}


def info(r):
    b = body(r)
    return {'http': r.status_code, 'code': b.get('code'), 'message': b.get('message')}


def _result_file():
    p = os.environ.get('QA_RESULTS')
    if p:
        return Path(p)
    name = Path(__import__('sys').argv[0]).stem
    d = EVIDENCE / 'session2'
    d.mkdir(exist_ok=True)
    return d / f'results-{name}.json'


def record(tc, status, steps, notes=None):
    assert status in ('PASS', 'FAIL', 'PARTIAL', 'BLOCKED')
    rows = []
    f = _result_file()
    if f.exists():
        rows = json.loads(f.read_text(encoding='utf-8'))
    entry = {
        'tc': tc,
        'status': status,
        'steps': steps,
        'run_at': datetime.now(timezone(timedelta(hours=7))).isoformat(),
        'runtime': 'Docker cyclosa-be profile=docker; PostgreSQL/Redis containers',
    }
    if notes:
        entry['notes'] = notes
    rows.append(entry)
    f.write_text(json.dumps(rows, ensure_ascii=False, indent=2), encoding='utf-8')
    print(tc, status, json.dumps(steps, ensure_ascii=False)[:500])


CASES = None


def case(tc):
    global CASES
    if CASES is None:
        data = json.loads((EVIDENCE / 'cases.json').read_text(encoding='utf-8'))
        CASES = {c['tc']: c for c in data}
    return CASES[tc]


def employee_by_code(code='NV-2026-00001'):
    row = sql(f"select id||'|'||company_id from employees where employee_code='{code}' and deleted_at is null")
    eid, cid = row.split('|')
    return eid, cid


def department_current(dept_id):
    return sql(f"select name||'|'||coalesce(parent_department_id::text,'') from department_versions where department_id='{dept_id}' and deleted_at is null order by effective_from desc limit 1")
