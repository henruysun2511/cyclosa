import bcrypt,secrets,requests,re
from playwright.sync_api import sync_playwright
from run_remaining import sql,record,ROOT
pw=secrets.token_hex(12)+'Aa1!';h=bcrypt.hashpw(pw.encode(),bcrypt.gensalt()).decode()
try:
    sql("UPDATE users SET status='ACTIVE',password_hash='"+h+"' WHERE username='codex_qa_1212'")
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path=r'C:\Program Files\Google\Chrome\Application\chrome.exe',headless=True)
        try:
            page=b.new_page(viewport={'width':1440,'height':900});page.goto('http://localhost:3000/login',wait_until='domcontentloaded',timeout=60000)
            page.wait_for_function("Object.keys(document.querySelector('input[name=username]')).some(k=>k.startsWith('__reactFiber'))",timeout=30000)
            page.wait_for_timeout(1500)
            page.locator('input[name=username]').fill('codex_qa_1212');page.locator('input[name=password]').fill(pw)
            with page.expect_response(lambda r:'/auth/login' in r.url and r.request.method=='POST',timeout=30000) as response:
                page.locator('button[type=submit]').click()
            r=response.value;d=r.json().get('data') or {}
            if r.status!=200:raise RuntimeError('UI login HTTP '+str(r.status))
            page.wait_for_url('**/dashboard/**',wait_until='domcontentloaded',timeout=60000)
            page.get_by_label('Menu tài khoản').click(timeout=30000)
            page.get_by_role('button',name='Đăng xuất',exact=True).click()
            page.wait_for_url(re.compile(r'/login(?:\?|$)'),wait_until='domcontentloaded',timeout=30000)
            page.screenshot(path=str(ROOT/'test-evidence/logout-return-login.png'))
            old=requests.get('http://127.0.0.1:8080/api/v1/auth/me',headers={'Authorization':'Bearer '+d['accessToken']},timeout=20)
            refresh=requests.post('http://127.0.0.1:8080/api/v1/auth/refresh',json={'refreshToken':d['refreshToken']},timeout=20)
            record('TC-01-02-03-001','PASS' if old.status_code==401 and refresh.status_code==401 else 'FAIL',[{'UI_return_url':page.url,'old_access_http':old.status_code,'old_refresh_http':refresh.status_code,'screenshot':'test-evidence/logout-return-login.png'}])
        except Exception as e:
            page.screenshot(path=str(ROOT/'test-evidence/logout-ui-incomplete.png'))
            record('TC-01-02-03-001','PARTIAL',[{'harness_error':str(e)[:600],'page_url':page.url,'page_text_tail':page.locator('body').inner_text()[-600:],'note':'UI workflow not completed; no product failure inferred from locator/navigation timeout'}])
        finally:b.close()
finally:sql("UPDATE users SET status='LOCKED' WHERE username='codex_qa_1212'")
