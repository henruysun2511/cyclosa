import bcrypt,secrets,requests
from run_remaining import sql,record
pw=secrets.token_hex(12)+'Aa1!';h=bcrypt.hashpw(pw.encode(),bcrypt.gensalt()).decode();base='http://127.0.0.1:8080/api/v1/';s=requests.Session();did=None
try:
    sql("UPDATE users SET status='ACTIVE',password_hash='"+h+"' WHERE username='codex_qa_1212'")
    d=s.post(base+'auth/login',json={'username':'codex_qa_1212','password':pw},timeout=20).json()['data'];s.headers['Authorization']='Bearer '+d['accessToken']
    r=s.post(base+'assistant/knowledge-base/documents',json={'title':'QA chunk boundary','category':'HR_POLICY','content':'a'*20+'\n\n'+'b'*21},timeout=20);r.raise_for_status();did=r.json()['data']['id']
    row=sql("select d.status,length(c.content),count(*) from knowledge_base_documents d join knowledge_base_chunks c on c.document_id=d.id where d.id='"+did+"' group by d.status,length(c.content)")
    record('TC-21-05-01-002','PASS' if row=='ACTIVE|21|1' else 'FAIL',[{'http':r.status_code,'document_status_chunk_length_count':row,'input_lengths':[20,21]}])
finally:
    if did:s.delete(base+'assistant/knowledge-base/documents/'+did,timeout=20)
    sql("UPDATE users SET status='LOCKED' WHERE username='codex_qa_1212'")
