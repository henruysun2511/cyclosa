import subprocess,json,uuid,hashlib
from pathlib import Path
from run_remaining import record
root=Path(__file__).resolve().parent.parent
def run(args,**kwargs):
    return subprocess.run(['docker','exec','-i','cyclosa-postgres']+args,capture_output=True,check=True,**kwargs)
db='qa_restore_'+uuid.uuid4().hex[:12]
backup=root/'test-evidence/cyclosa-test-backup.sql'
try:
    data=run(['pg_dump','-U','postgres','-d','cyclosa_db','--no-owner','--no-privileges']).stdout
    backup.write_bytes(data)
    record('TC-28-01-01-001','PASS',[{'bytes':len(data),'sha256':hashlib.sha256(data).hexdigest(),'path':str(backup.relative_to(root)),'pg_dump_exit':0}])
    run(['createdb','-U','postgres',db])
    restore=run(['psql','-v','ON_ERROR_STOP=1','-U','postgres','-d',db],input=data)
    tables=run(['psql','-U','postgres','-d','cyclosa_db','-At','-c',"select tablename from pg_tables where schemaname='public' order by tablename"]).stdout.decode().splitlines()
    query=' UNION ALL '.join("select '"+t+"',count(*),md5(coalesce(string_agg(h,'' order by h),'')) from (select md5(row_to_json(t)::text) h from public.\""+t+'" t) s' for t in tables)
    def hashes(database):
        rows=run(['psql','-U','postgres','-d',database,'-At','-c',query]).stdout.decode().splitlines()
        return {r.split('|',1)[0]:r.split('|',1)[1] for r in rows}
    source,target=hashes('cyclosa_db'),hashes(db)
    result=[{'table':t,'source':source[t],'restored':target[t],'match':source[t]==target[t]} for t in tables]
    (root/'test-evidence/backup-restore-comparison.json').write_text(json.dumps(result,indent=2),encoding='utf-8')
    record('TC-28-01-02-001','PASS' if all(r['match'] for r in result) else 'FAIL',[{'restored_database':db,'tables':len(tables),'mismatches':[r for r in result if not r['match']],'evidence':'test-evidence/backup-restore-comparison.json'}])
finally:
    run(['dropdb','--if-exists','-U','postgres',db])
