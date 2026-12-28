"""Обложка Reels: python3 studio/cover.py СЦЕНА СЕКУНДА -> images/covers/СЦЕНА.jpg. В сцене доступен флаг window.COVER.
Сетка профиля показывает центр 3:4, поэтому заголовок держим в зоне y 260-1660."""
import sys, os, io, threading, functools, http.server
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import render as r
from PIL import Image
from playwright.sync_api import sync_playwright
scene, t = sys.argv[1], float(sys.argv[2])
srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(r.Quiet, directory=r.ROOT)); threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b, pg = r.page(p, scene, srv.server_port); pg.evaluate('window.COVER=1'); im = Image.open(io.BytesIO(r.shot(pg, t))).convert('RGB'); b.close()
os.makedirs('images/covers', exist_ok=True); im.save(f'images/covers/{scene}.jpg', quality=93)
s = Image.new('RGB', (900, 800), 'white'); s.paste(im.resize((450, 800)), (0, 0)); s.paste(im.crop((0, 240, 1080, 1680)).resize((420, 560)), (470, 120)); s.save('build/cover.jpg')
