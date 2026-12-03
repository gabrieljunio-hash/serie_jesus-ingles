# python motor/capa.py ep01
import sys,json
from shot import *
ep=sys.argv[1]
with sync_playwright() as p:
    b,pg=abrir(p,extra=['motor/tempo.js',f'episodios/{ep}/{ep}.js']);pg.evaluate('D=>capa(D)',json.loads((R/f'episodios/{ep}/dados.json').read_text()));(R/f'saida/{ep}_capa.jpg').write_bytes(jpg(pg,.94))
