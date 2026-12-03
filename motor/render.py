#!/usr/bin/env python3
"""python motor/render.py ep01 folha [t1,t2,...]  |  video  |  info"""
import sys,json,subprocess,io
from shot import *
ep=sys.argv[1];modo=sys.argv[2];D=json.loads((R/f'episodios/{ep}/dados.json').read_text())
def carregar(p):
    b,pg=abrir(p,extra=['motor/tempo.js',f'episodios/{ep}/{ep}.js'])
    pg.evaluate('D=>{window.E=episodio(D)}',D);return b,pg
def info(pg):
    return pg.evaluate('()=>({dur:E.dur,planos:E.planos.map(p=>p.t0),words:E.words.map(w=>[w.w,w.a,w.b,w.src])})')
def video(parte,n,fps=30):
    with sync_playwright() as p:
        b,pg=carregar(p);N=int(info(pg)['dur']*fps);a,z=N*parte//n,N*(parte+1)//n
        ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-framerate',str(fps),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','fast','-crf','23','-maxrate','6M','-bufsize','12M','-pix_fmt','yuv420p',str(R/f'saida/_{ep}_{parte}.mp4')],stdin=subprocess.PIPE)
        for f in range(a,z):
            pg.evaluate(f'E.render({f/fps})');ff.stdin.write(jpg(pg))
        ff.stdin.close();ff.wait()
with sync_playwright() if modo!='video' else __import__('contextlib').nullcontext() as p:
    if modo=='video':video(int(sys.argv[3]),int(sys.argv[4]))
    else:
        b,pg=carregar(p);I=info(pg)
        (R/f'episodios/{ep}/tempos.json').write_text(json.dumps(I))
        if modo=='folha':
            from PIL import Image,ImageDraw
            ts=[float(x) for x in sys.argv[3].split(',')] if len(sys.argv)>3 else [i*2.4+1 for i in range(int((I['dur']-1)/2.4)+1)]
            cols=6;tw,th=360,640;S=Image.new('RGB',(cols*tw,((len(ts)+cols-1)//cols)*th))
            for i,t in enumerate(ts):
                pg.evaluate(f'E.render({t})');im=Image.open(io.BytesIO(jpg(pg))).resize((tw,th));ImageDraw.Draw(im).text((8,8),f'{t:.1f}s',fill='yellow',font_size=26);S.paste(im,((i%cols)*tw,(i//cols)*th))
            S.save(R/f'saida/{ep}_folha.jpg',quality=88)
        print('dur',round(I['dur'],2),'planos',[round(x,1) for x in I['planos']])
