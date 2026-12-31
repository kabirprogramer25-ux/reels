import http.server,threading,functools,statistics as st
from playwright.sync_api import sync_playwright
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=srv.serve_forever,daemon=True).start()
with sync_playwright() as p:
    b=p.chromium.launch(args=['--no-proxy-server'])
    for thr in (4,):
        for m in ('before','after'):
            J=[];P=[]
            for k in range(5):
                pg=b.new_page(viewport={'width':390,'height':800});c=pg.context.new_cdp_session(pg)
                pg.on('pageerror',lambda e:print('ERR',e))
                pg.goto(f'http://127.0.0.1:{srv.server_port}/index.html?m={m}');c.send('Emulation.setCPUThrottlingRate',{'rate':thr})
                r=pg.evaluate('go()');J.append(r['js']);P.append(r['paint']);first=r['first']
                c1=pg.evaluate('cards()');pg.wait_for_timeout(1500);c2=pg.evaluate('cards()')
                pg.mouse.move(200,400);mx=c2
                for _ in range(12):pg.mouse.wheel(0,2500);pg.wait_for_timeout(120);mx=max(mx,pg.evaluate('cards()'))
                pg.wait_for_timeout(1200);c3=pg.evaluate('cards()');nodes=pg.evaluate("document.querySelectorAll('#r *').length");pg.close()
            print(f'cpu x{thr} {m}: first render {first}, cards now {c1}, idle {c2}, max scroll {mx}, after scroll {c3}, nodes {nodes}, js median {st.median(J):.0f} ms ({min(J):.0f}-{max(J):.0f}), paint median {st.median(P):.0f}')
