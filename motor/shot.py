# uso: python motor/shot.py ep01 saida/arquivo.png "expressao js"
import sys,base64,asyncio,pathlib
from playwright.sync_api import sync_playwright
R=pathlib.Path(__file__).resolve().parent.parent
def abrir(p,ep=None,extra=()):
    b=p.chromium.launch(args=['--allow-file-access-from-files']);pg=b.new_page(viewport={'width':1080,'height':1920})
    errs=[];pg.on('pageerror',lambda e:print('ERRO JS:',e))
    pg.goto((R/'motor/index.html').as_uri())
    for s in extra: pg.add_script_tag(url=(R/s).as_uri())
    pg.evaluate("async()=>{await document.fonts.load('800 80px Mont')}")
    return b,pg
def jpg(pg,q=.92):
    return base64.b64decode(pg.evaluate(f"document.getElementById('c').toDataURL('image/jpeg',{q})").split(',')[1])
