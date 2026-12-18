# Viewport matrix: mobile, tablet (portrait+landscape), laptop, desktop, ultra-wide
import sys
from playwright.sync_api import sync_playwright
BASE='http://localhost:4173'
VPS={'mobile-360':(360,740),'mobile-375':(375,740),'mobile-414':(414,860),'tablet-768':(768,1024),'tablet-820':(820,1180),'tablet-land-1024':(1024,768),'laptop-1280':(1280,720),'laptop-1366':(1366,768),'desktop-1440':(1440,900),'desktop-1920':(1920,1080),'ultra-2560':(2560,1440)}
ROUTES=['/','/students','/colleges','/partners','/community','/initiatives','/immersion','/tools','/booth','/streak','/linkedin-builder','/circle-match','/gallery','/committee','/governance','/impact','/faq','/contact','/members','/nope']
n=0; fails=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    for name,(w,h) in VPS.items():
        pg=b.new_page(viewport={'width':w,'height':h})
        for r in ROUTES:
            pg.goto(BASE+r); pg.wait_for_load_state('networkidle'); pg.evaluate("document.querySelectorAll('.reveal').forEach(e=>e.classList.add('in'))")
            o=pg.evaluate("""()=>{const W=document.documentElement.clientWidth;
              const over=document.documentElement.scrollWidth-W;
              const clipped=[...document.querySelectorAll('main *, header *')].filter(e=>{const s=getComputedStyle(e);if(s.position==='fixed'||s.position==='absolute')return false;const r=e.getBoundingClientRect();return r.width>0&&(r.right>W+2||r.left<-2)&&!e.closest('[class*=overflow-]')&&!e.closest('pre')}).slice(0,3).map(e=>e.tagName+'.'+(e.className||'').toString().slice(0,40));
              const small=[...document.querySelectorAll('header button, header a')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height<40}).length;
              const tiny=[...document.querySelectorAll('main p, main li, main dd, main dt')].filter(e=>parseFloat(getComputedStyle(e).fontSize)<12 && e.textContent.trim()).length;
              const hdrH=document.querySelector('header').getBoundingClientRect().height;
              return {over,clipped,small,tiny,hdrH}}""")
            for k,cond in [('overflow',o['over']<=1),('clipped',not o['clipped']),('header tap targets',o['small']==0),('font>=12px',o['tiny']==0),('header height stable',o['hdrH']<=72)]:
                n+=1
                if not cond: fails.append(f'[{name}] {r} {k}: {o}')
        # nav drawer at this size
        pg.goto(BASE+'/'); pg.click('header button[aria-haspopup=dialog]'); pg.wait_for_timeout(700)
        bb=pg.evaluate("(()=>{const r=document.getElementById('side-nav').getBoundingClientRect();return {l:r.left,w:r.width,h:r.height,vh:innerHeight,vw:innerWidth}})()")
        n+=3
        if abs(bb['l'])>1: fails.append(f'[{name}] panel not at left edge {bb}')
        if bb['w']>bb['vw']*0.9: fails.append(f'[{name}] panel too wide {bb}')
        if abs(bb['h']-bb['vh'])>1: fails.append(f'[{name}] panel not full height {bb}')
        pg.keyboard.press('Escape'); pg.close()
    b.close()
print(f'{n-len(fails)}/{n} responsive checks passed')
for f in fails[:25]: print('FAIL',f)
