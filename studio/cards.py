"""Карусель: python3 studio/cards.py ИМЯ -> images/ИМЯ/01.jpg… (1080x1350 JPEG) и build/cards.jpg"""
import base64, functools, http.server, io, os, sys, threading
from PIL import Image
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT); os.makedirs('build', exist_ok=True)
name = sys.argv[1]; out = f'images/{name}'; os.makedirs(out, exist_ok=True)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Q, directory=ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
CH = next((c for c in ('/usr/bin/google-chrome', '/usr/bin/chromium') if os.path.exists(c)), None)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CH, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-proxy-server'])
    pg = b.new_page(); pg.on('pageerror', lambda e: print('ERR', e))
    pg.goto(f'http://127.0.0.1:{srv.server_port}/studio/index.html?dir=carousels&scene={name}'); pg.wait_for_function('window.ready', timeout=90000)
    ims = []
    for i in range(pg.evaluate('N')):
        d = base64.b64decode(pg.evaluate("i=>{draw(i);return document.getElementById('o').toDataURL('image/png').split(',')[1]}", i))
        im = Image.open(io.BytesIO(d)).convert('RGB'); im.save(f'{out}/{i+1:02d}.jpg', quality=94, subsampling=0); ims.append(im)
    b.close()
s = Image.new('RGB', (5 * 480, -(-len(ims) // 5) * 600))
for i, im in enumerate(ims): s.paste(im.resize((480, 600), Image.LANCZOS), (i % 5 * 480, i // 5 * 600))
s.save('build/cards.jpg', quality=92)
