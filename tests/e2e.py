import sys, json, re, subprocess, time, urllib.parse
from playwright.sync_api import sync_playwright
BASE='http://localhost:4173'
ROUTES=['/','/students','/colleges','/partners','/community','/initiatives','/immersion','/tools','/booth','/streak','/linkedin-builder','/circle-match','/gallery','/committee','/governance','/impact','/faq','/contact','/members','/competitions','/apply','/nope']
res=[]; fails=[]
def ok(name,cond,detail=''):
    res.append((name,bool(cond)))
    if not cond: fails.append(f'{name} {detail}')
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream'])
    for vp,(w,h) in {'mobile':(375,740),'desktop':(1280,800)}.items():
        ctx=b.new_context(viewport={'width':w,'height':h},permissions=['microphone'],ignore_https_errors=True)
        pg=ctx.new_page(); errs=[]
        pg.on('console',lambda m: errs.append(m.text) if m.type=='error' and 'ERR_NAME_NOT_RESOLVED' not in m.text else None); pg.on('pageerror',lambda e: errs.append(str(e)))
        for r in ROUTES:
            pg.goto(BASE+r); pg.wait_for_load_state('networkidle')
            n=pg.locator('h1').count()
            ok(f'[{vp}] {r} has one h1',n==1,f'h1 count={n}')
            ow=pg.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth')
            ok(f'[{vp}] {r} no horizontal overflow',ow<=1,f'overflow={ow}px')
            ok(f'[{vp}] {r} has title',len(pg.title())>5)
            bad=pg.evaluate("""()=>[...document.querySelectorAll('a[href^=http]')].filter(a=>a.target!=='_blank'||!/noopener/.test(a.rel)).map(a=>a.href)""")
            ok(f'[{vp}] {r} external links safe',not bad,str(bad))
            small=pg.evaluate("""()=>[...document.querySelectorAll('button,a.btn,a.btn-primary,a.btn-ghost')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&r.height<40}).length""")
            ok(f'[{vp}] {r} tap targets >=40px',small==0,f'{small} small')
        ok(f'[{vp}] no console errors',not errs,str(errs[:3]))
        ctx.close()
    # functional tests (desktop)
    ctx=b.new_context(viewport={'width':1280,'height':800},permissions=['microphone']); pg=ctx.new_page()
    def go(r): pg.goto(BASE+r); pg.wait_for_load_state('networkidle')
    # scroll to top on navigation
    go('/'); pg.evaluate('window.scrollTo(0,1500)'); pg.click('button:has-text("Menu")'); pg.click('#side-nav >> text=FAQ'); pg.wait_for_timeout(300)
    ok('route change scrolls to top',pg.evaluate('window.scrollY')<5)
    # initiatives filter
    go('/initiatives'); ok('13 initiatives shown',pg.locator('article').count()==13)
    pg.click('button:has-text("Wellness & Global")'); ok('filter -> 3',pg.locator('article').count()==3)
    pg.click('button:has-text("All")'); ok('filter all -> 13',pg.locator('article').count()==13)
    ok('6 live projects',(go('/partners'),pg.locator('article').count())[1]==6)
    go('/colleges'); ok('7 college benefits',pg.locator('article').count()==7)
    go('/faq'); ok('4 FAQ items',pg.locator('details').count()==4)
    pg.click('details >> nth=0 >> summary'); ok('FAQ opens',pg.locator('details >> nth=0').get_attribute('open') is not None)
    # estimator
    go('/immersion'); txt=pg.inner_text('#investment'); ok('estimator default ₹1,20,000','1,20,000' in txt,txt[:200])
    pg.click('#investment button:has-text("4 days")'); ok('estimator 4 days -> ₹2,40,000','2,40,000' in pg.inner_text('#investment'))
    pg.locator('#cohort').fill('40'); ok('estimator 40x4 -> ₹4,80,000','4,80,000' in pg.inner_text('#investment'))
    # proposal form opens whatsapp with encoded details
    for k,v in {'org':'Test Univ','coord':'Dr A','email':'a@b.co','phone':'9999999999','size':'30','month':'March'}.items(): pg.fill('#'+k,v)
    got=[]
    ctx.route('**/api.whatsapp.com/**',lambda r:(got.append(r.request.url),r.fulfill(body='ok')))
    pg.click('button:has-text("Continue to WhatsApp")'); pg.wait_for_timeout(800)
    u=got[0] if got else ''; ok('proposal opens wa with details','918383848516' in u and 'Test' in urllib.parse.unquote(u),u[:120])
    # circle quiz
    go('/circle-match')
    for i in range(3): pg.locator('fieldset button >> nth=0').click()
    ok('quiz result shown',pg.locator('text=Your curated initiatives match').count()==1)
    ok('quiz 1-4 results',1<=pg.locator('.card li').count()<=4)
    pg.click('button:has-text("Restart quiz")'); ok('quiz restarts',pg.locator('fieldset').count()==1)
    # streak
    go('/streak')
    for _ in range(2): pg.click('button:has-text("Win match")')
    ok('streak 2 -> level 2','Level 2' in pg.inner_text('.card'))
    pg.click('button:has-text("Lose match")'); ok('loss keeps level','Level 2' in pg.inner_text('.card') and 'Win streak: 2' in pg.inner_text('.card'))
    pg.click('button:has-text("Reset")'); ok('reset','Newcomer' in pg.inner_text('.card'))
    # linkedin
    go('/linkedin-builder'); pg.fill('#w','I spoke for 2 minutes without notes.'); pg.click('button:has-text("Generate post")')
    ok('linkedin post generated','2 minutes' in pg.inner_text('pre') and '#InteractUp' in pg.inner_text('pre'))
    # gallery
    go('/gallery'); pg.click('[role=tab]:has-text("Leader Talks")'); ok('gallery filter selects',pg.locator('[role=tab][aria-selected=true]').inner_text().lower()=='leader talks')
    # contact volunteer
    go('/contact'); pg.click('button:has-text("Want to volunteer?")'); ok('volunteer confirm dialog',pg.locator('[role=dialog]').count()==1)
    h=pg.locator('[role=dialog] a').get_attribute('href'); ok('volunteer link encoded wa','918383848516' in h and 'volunteer' in urllib.parse.unquote(h))
    pg.click('button:has-text("Cancel")'); ok('volunteer cancel',pg.locator('[role=dialog]').count()==0)
    # booth with fake mic
    go('/booth'); pg.click('button:has-text("Start 30s challenge")'); pg.wait_for_timeout(1500)
    ok('booth topic shown',pg.locator('text=Press start to get a topic').count()==0)
    ok('booth timer counting',int(re.search(r'(\d+)s',pg.inner_text('.font-display.text-5xl')).group(1))<30)
    pg.fill('textarea','I think leadership means helping people grow and take ownership um like every day basically'); pg.click('button:has-text("Stop now")'); pg.wait_for_timeout(500)
    ok('booth diagnostic shows',pg.locator('text=Your up-skilling diagnostic').count()==1)
    ok('booth counts fillers',pg.locator('dt:has-text("Filler words") + dd').inner_text().strip().isdigit())
    # logo
    go('/'); ok('header logo image loads',pg.evaluate("(()=>{const i=document.querySelector('header img');return !!i&&i.complete&&i.naturalWidth>0&&i.alt==='InteractUp'})()"))
    ok('footer logo image loads',pg.evaluate("(()=>{const i=document.querySelector('footer img');return !!i&&i.complete&&i.naturalWidth>0})()"))
    ok('favicon declared',pg.evaluate("document.querySelector('link[rel=icon]').getAttribute('href')")=='/favicon.png')
    # side-peek navigation
    for w,h in [(375,740),(1280,800)]:
        pg.set_viewport_size({'width':w,'height':h}); go('/')
        pg.click('button:has-text("Menu")'); pg.wait_for_timeout(400)
        ok(f'side peek opens ({w}px)',pg.locator('#side-nav').count()==1 and pg.get_attribute('button:has-text("Menu")','aria-expanded')=='true')
        ok(f'side peek lists 14 links + home ({w}px)',pg.locator('#side-nav nav a').count()==15)
        ok(f'side peek focus inside ({w}px)',pg.evaluate("document.getElementById('side-nav').contains(document.activeElement)"))
        for _ in range(30): pg.keyboard.press('Tab')
        ok(f'focus trapped ({w}px)',pg.evaluate("document.getElementById('side-nav').contains(document.activeElement)"))
        ok(f'body scroll locked ({w}px)',pg.evaluate("document.body.style.overflow")=='hidden')
        ow=pg.evaluate('document.documentElement.scrollWidth - document.documentElement.clientWidth'); ok(f'no overflow with panel ({w}px)',ow<=1)
        pg.keyboard.press('Escape'); pg.wait_for_timeout(200); ok(f'Escape closes ({w}px)',pg.locator('#side-nav').count()==0)
        ok(f'focus returns to Menu ({w}px)',pg.evaluate("document.activeElement.textContent.includes('Menu')"))
        pg.click('button:has-text("Menu")'); pg.click('[data-testid=backdrop]',position={'x':w-8,'y':300}); ok(f'backdrop closes ({w}px)',pg.locator('#side-nav').count()==0)
        pg.click('button:has-text("Menu")'); pg.click('#side-nav >> text=Colleges'); pg.wait_for_timeout(300)
        ok(f'navigates+closes ({w}px)',pg.url.endswith('/colleges') and pg.locator('#side-nav').count()==0)
        ok(f'active link highlighted ({w}px)',(pg.click('button:has-text("Menu")'),pg.locator('#side-nav a[aria-current=page]').count())[1]>=1)
        if w==1280: pg.wait_for_timeout(400); pg.screenshot(path='/home/claude/shot_sidepeek.png')
        pg.keyboard.press('Escape')
    # keyboard: skip link + escape
    pg.set_viewport_size({'width':1280,'height':800}); go('/'); pg.keyboard.press('Tab'); ok('skip link focusable',pg.evaluate('document.activeElement.textContent').startswith('Skip'))
    # screenshots
    for r,n in [('/','home'),('/immersion','immersion'),('/colleges','colleges')]:
        go(r); pg.wait_for_timeout(300); pg.screenshot(path=f'/home/claude/shot_{n}.png',full_page=False)
    b.close()
passed=sum(1 for _,c in res if c); print(f'{passed}/{len(res)} passed')
for f in fails: print('FAIL',f)
