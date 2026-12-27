"""brand.py [name part] : draws logo, cut-outs and thumbnails into brand/"""
import sys,os,base64,argparse
H=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,H+'/../../.claude/skills/inkorama-animation/scripts')
import render;from playwright.sync_api import sync_playwright
os.makedirs(H+'/brand',exist_ok=True)
with sync_playwright() as pw:
    b,p=render.page(pw,render.serve(H),argparse.Namespace(project=H,size='192x108',story='story.js',vo='vo.json'))
    for n in p.evaluate("Promise.all([import('/project/brand.js'),import('/project/thumbs.js')]).then(([a,b])=>{window.A={...a.art,...b.art};return Object.keys(A)})"):
        if len(sys.argv)>1 and sys.argv[1] not in n: continue
        d=p.evaluate("n=>A[n]().toDataURL('image/png')",n);open(f'{H}/brand/{n}.png','wb').write(base64.b64decode(d.split(',')[1]));print(n)
    b.close()
