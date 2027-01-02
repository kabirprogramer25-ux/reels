"""Сборка ролика.
  python3 studio/render.py still SCENE 0 1.5 8 ...   -> build/sheet.jpg (проверка кадров)
  python3 studio/render.py video SCENE               -> videos/SCENE.mp4 (1080x1920, 30 fps, до ~9 МБ)
"""
import base64, functools, http.server, os, subprocess, sys, threading
from multiprocessing import Process
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT); os.makedirs('build', exist_ok=True)
CHROME = next((c for c in ('/usr/bin/google-chrome', '/usr/bin/chromium') if os.path.exists(c)), None)
FPS = 30
BT = ['-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709']

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

def page(p, scene, port):
    b = p.chromium.launch(executable_path=CHROME, args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-proxy-server'])
    pg = b.new_page(); pg.on('pageerror', lambda e: print('ERR', e))
    pg.goto(f'http://127.0.0.1:{port}/studio/index.html?scene={scene}'); pg.wait_for_function('window.ready', timeout=90000)
    return b, pg

def shot(pg, t):
    return base64.b64decode(pg.evaluate("t=>{draw(t);return document.getElementById('o').toDataURL('image/jpeg',.93).split(',')[1]}", t))

def part(scene, port, a, z, out):
    with sync_playwright() as p:
        b, pg = page(p, scene, port)
        f = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', str(FPS), '-i', '-',
            '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-crf', '16', '-preset', 'veryfast', *BT, '-threads', '1', out], stdin=subprocess.PIPE)
        for i in range(a, z): f.stdin.write(shot(pg, i / FPS))
        f.stdin.close(); b.close()
        if f.wait(): sys.exit(1)

if __name__ == '__main__':
    mode, scene = sys.argv[1], sys.argv[2]
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT)); port = srv.server_port
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    if mode == 'still':
        from PIL import Image
        import io
        with sync_playwright() as p:
            b, pg = page(p, scene, port)
            ims = [Image.open(io.BytesIO(shot(pg, float(t)))).resize((396, 704)) for t in sys.argv[3:]]; b.close()
        s = Image.new('RGB', (6 * 400, -(-len(ims) // 6) * 712))
        for i, im in enumerate(ims): s.paste(im, (i % 6 * 400, i // 6 * 712))
        s.save('build/sheet.jpg', quality=90); print('build/sheet.jpg')
    else:
        with sync_playwright() as p:
            b, pg = page(p, scene, port); dur = pg.evaluate('window.DUR'); b.close()
        n = round(dur * FPS); m = n // 2
        ps = [Process(target=part, args=(scene, port, 0, m, 'build/p1.mp4')), Process(target=part, args=(scene, port, m, n, 'build/p2.mp4'))]
        [q.start() for q in ps]; [q.join() for q in ps]
        if any(q.exitcode for q in ps): sys.exit('render failed')
        subprocess.run([sys.executable, f'scenes/{scene}/audio.py', 'build/a.wav'], check=True)
        open('build/l.txt', 'w').write('file p1.mp4\nfile p2.mp4\n'); out = f'videos/{scene}.mp4'
        kbps = min(5000, int(float(os.environ.get('MB', 9)) * 8000 / dur) - 200)  # длинный ролик: MB=28 python3 studio/render.py …
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-i', 'build/l.txt', '-i', 'build/a.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'medium',
            '-b:v', f'{kbps}k', '-maxrate', '6500k', '-bufsize', '9000k', '-pix_fmt', 'yuv420p', '-g', '60', *BT, '-c:a', 'aac', '-b:a', '160k', '-ar', '48000', '-movflags', '+faststart', out], check=True)
        print(out, round(os.path.getsize(out) / 1e6, 1), 'MB')
