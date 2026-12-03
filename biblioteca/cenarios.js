// BIBLIOTECA: cenários e objetos reutilizáveis
function ceu(c,top,bot,estrelas=0,t=0){const g=c.createLinearGradient(0,-300,0,1500);g.addColorStop(0,top);g.addColorStop(1,bot);c.fillStyle=g;c.fillRect(-800,-800,2700,3500);
 for(let i=0;i<estrelas;i++){c.fillStyle=`rgba(230,238,255,${.25+.5*rnd(i)+.2*Math.sin(t*2+i)})`;c.beginPath();c.arc(rnd(i+1)*1700-300,rnd(i+2)*1000-150,1+rnd(i+3)*2.4,0,7);c.fill()}}
function lua(c,x,y,r){glow(c,x,y,r*5,'150,180,255',.28);S(c,oval(x,y,r,r),'#e8efff','#bccae8',{rim:false,off:14,lw:4})}
function colinas(c,y,col,seed,amp=90){const p=[[-500,2600]];for(let x=-500;x<=1600;x+=150)p.push([x,y-rnd(seed+x)*amp]);p.push([1600,2600]);c.fillStyle=col;c.fill(poly(p))}
function chao(c,y,a,b){c.fillStyle=a;c.fillRect(-600,y,2300,1600);for(let i=0;i<90;i++){const yy=y+30+rnd(i)*700,xx=rnd(i+4)*1700-300;S(c,oval(xx,yy,8+rnd(i+2)*22,4+rnd(i+3)*8),a,b,{rim:false,lw:3,off:6})}c.strokeStyle=INK;c.lineWidth=7;c.beginPath();c.moveTo(-600,y);c.lineTo(1700,y);c.stroke()}
function casa(c,x,y,w,h,cor,som,luz){S(c,poly([[x,y],[x+4,y-h],[x+w-4,y-h-6],[x+w,y]]),cor,som,{off:40,lw:6});S(c,poly([[x-14,y-h],[x+w+14,y-h-6],[x+w+10,y-h-30],[x-10,y-h-24]]),cor,som,{off:12,lw:6});
 for(let i=0;i<2;i++){const wx=x+w*(.18+.46*i),wy=y-h*.72,lit=luz&&i;S(c,poly([[wx,wy],[wx+w*.17,wy],[wx+w*.17,wy+70],[wx,wy+70]]),lit?'#ffbd55':'#171320',null,{rim:false,lw:6});if(lit)glow(c,wx+w*.08,wy+35,150,'255,170,60',.35)}
 for(let i=0;i<5;i++){const xx=x+20+rnd(x+i)*(w-70),yy=y-30-rnd(y+i+w)*(h-80);line(c,[[xx,yy],[xx+34,yy+2]],4,som)}}
function pedras(c,x0,y0,x1,y1,cor,som){S(c,poly([[x0,y0],[x1,y0],[x1,y1],[x0,y1]]),cor,som,{off:30});let r=0;for(let y=y0;y<y1-10;y+=84,r++){line(c,[[x0,y],[x1,y]],4,som);for(let x=x0+(r%2?70:140);x<x1-20;x+=140)line(c,[[x,y],[x,Math.min(y+84,y1)]],4,som)}}
// portão da cidade: abertura central; aberto 0..1; tranca = altura da barra erguida
function portao(c,o={}){const{aberto=0,mostraFolhas=true}=o;
 pedras(c,-500,180,190,1500,'#6a5e63','#443c46');pedras(c,890,180,1600,1500,'#6a5e63','#443c46');
 const arco=P('M190 560 Q540 190 890 560 L890 260 Q540 100 190 260 Z');S(c,arco,'#74676b','#4b424b');pedras(c,150,60,930,215,'#6a5e63','#443c46');
 for(let i=0;i<9;i++)S(c,poly([[-420+i*225,180],[-420+i*225,80],[-300+i*225,80],[-300+i*225,180]]),'#6a5e63','#443c46',{off:18});
 if(mostraFolhas)for(const s of[-1,1]){const hx=540+s*350,ex=540+s*aberto*290,ty=450-(1-aberto)*74;
  const folha=poly([[hx,555],[ex,ty+aberto*30],[ex,1500],[hx,1500]]);S(c,folha,'#6b432a','#432918',{off:24});
  if(Math.abs(hx-ex)>90){for(let i=1;i<5;i++){const x=lerp(hx,ex,i/5);line(c,[[x,lerp(555,ty+aberto*30,i/5)],[x,1500]],6)}for(const y of[720,1230]){line(c,[[hx,y],[ex,y]],34);line(c,[[hx,y],[ex,y]],20,'#4d4a52');for(let i=1;i<6;i++){c.fillStyle='#a7a2ac';c.beginPath();c.arc(lerp(hx,ex,i/6),y,6,0,7);c.fill()}}}}}
function tocha(c,t,x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);S(c,limb(0,20,12,250,36,26),'#6b4526','#432a16',{off:9});S(c,poly([[-36,-8],[36,-8],[24,48],[-24,48]]),'#4c4248','#2d262c',{off:12});
 glow(c,0,-60,520,'255,140,50',.22+.04*Math.sin(t*13)+.03*Math.sin(t*29));
 const f=(h,w,col,k)=>{const a=Math.sin(t*11+k)*12,b=Math.sin(t*17+k*2)*9;c.fillStyle=col;const p=blob([[-w,-20],[-w*.7,-h*.5+b],[a,-h],[w*.45+b*.4,-h*.55],[w,-22],[0,10]]);c.fill(p);if(k===0){c.strokeStyle=INK;c.lineWidth=5;c.stroke(p)}};
 f(170,52,'#e8561c',0);f(122,36,'#ff9d22',2);f(72,20,'#ffe27a',4);
 for(let i=0;i<9;i++){const k=(t*.7+rnd(i))%1;c.fillStyle=`rgba(255,170,70,${1-k})`;c.fillRect(Math.sin(i*5+t*3)*50,-90-k*260,5,5)}c.restore()}
function lamparina(c,t,x,y){S(c,blob([[x-45,y],[x-20,y-24],[x+30,y-22],[x+62,y-8],[x+28,y+16],[x-25,y+16]]),'#a8683a','#6e4122');glow(c,x+60,y-40,380,'255,180,80',.3+.04*Math.sin(t*12));c.fillStyle='#ffd264';c.fill(blob([[x+48,y-14],[x+56+Math.sin(t*10)*5,y-62],[x+72,y-16]]))}
function jumento(c,t,x,y,s,anda=1){c.save();c.translate(x,y);c.scale(s,s);const C=['#85766d','#5a4e49'];
 for(const[i,lx]of[[0,-180],[1,-110],[2,100],[3,170]].map(a=>a)){const sw=Math.sin(t*5+i*1.7)*26*anda;S(c,limb(lx,80,lx+sw,330-Math.max(0,sw)*.5,62,36),...C,{off:12});S(c,oval(lx+sw,340-Math.max(0,sw)*.5,28,18),'#332a28','#1c1716',{off:8})}
 S(c,oval(0,50,255,135),...C,{off:44});S(c,blob([[-90,-82],[110,-85],[135,40],[0,75],[-110,40]]),'#8d4b32','#5e2f1f',{off:24});S(c,oval(20,-95,115,48),'#bb9a68','#876c44',{off:18});
 const nod=Math.sin(t*5)*8*anda;c.translate(0,nod);S(c,limb(-190,20,-300,-110,150,100),...C,{off:30});
 for(const k of[0,1])S(c,blob([[-318+k*62,-165],[-345+k*95,-340],[-300+k*92,-330],[-275+k*55,-165]]),...C,{off:15});
 S(c,blob([[-250,-175],[-345,-170],[-430,-40],[-420,15],[-350,20],[-255,-80]]),...C,{off:24});S(c,oval(-398,-8,48,36,-.5),'#cbbcae','#9b8c7f',{off:12});
 S(c,oval(-325,-105,17,20),'#1a1010',null,{lw:4,rim:false});c.fillStyle='#fff';c.fill(oval(-330,-112,5,5));line(c,[[-424,-10],[-410,-18]],8);
 line(c,[[-375,-60],[-300,-30],[-255,-100]],9,'#3b2416');line(c,[[250,30],[310,130+nod],[285,220]],18,'#4a3e39');c.restore()}
function camelo(c,t,x,y,s,k=0){c.save();c.translate(x,y);c.scale(s,s);const C=['#6e4a2c','#4a301c'];
 for(const[i,lx]of[-150,-90,90,150].entries()){const sw=Math.sin(t*3.4+i*1.6+k)*34;S(c,limb(lx,0,lx+sw,290,48,26),...C,{off:10})}
 S(c,blob([[-210,-20],[-120,-90],[-20,-210],[80,-90],[200,-50],[190,60],[-160,70]]),...C,{off:30});
 S(c,limb(-180,0,-290,-170,92,48),...C,{off:16});S(c,blob([[-270,-215],[-320,-220],[-405,-165],[-390,-130],[-295,-140],[-260,-170]]),...C,{off:14});
 S(c,blob([[-55,-170],[-35,-330],[25,-325],[65,-165]]),'#37446b','#222b46',{off:20});S(c,oval(-6,-352,38,42),'#2c1d14','#170f0a',{off:10});S(c,blob([[-55,-340],[-8,-420],[42,-345],[0,-368]]),'#c9a14a','#8d6d28',{off:12});c.restore()}
function pegadas(c,n,x0,y0,x1,y1){for(let i=0;i<n;i++){const k=i/(n-1),s=lerp(1.9,.5,k),x=lerp(x0,x1,k)+(i%2?38:-38)*s+Math.sin(k*5)*30,y=lerp(y0,y1,Math.pow(k,.8));c.save();c.translate(x,y);c.scale(s,s*.55);c.rotate((i%2?.1:-.1));for(const sh of[blob([[-24,-42],[0,-58],[24,-42],[20,0],[12,14],[-12,14],[-20,0]]),oval(0,40,17,22)]){c.fillStyle='#120a10';c.fill(sh);c.save();c.clip(sh);c.translate(0,-7);c.strokeStyle=L.rim;c.lineWidth=5;c.stroke(sh);c.restore()}c.restore()}}
function nevoa(c,t,y,a,rgb='150,170,215'){for(let i=0;i<7;i++){const x=((rnd(i)*1800+t*14*(.4+rnd(i+2)))%1900)-400,g=c.createRadialGradient(0,0,0,0,0,360);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);c.save();c.translate(x,y+rnd(i+1)*160-80);c.scale(1,.28);c.fillStyle=g;c.fillRect(-360,-360,720,720);c.restore()}}
// primeiro plano desfocado
function frente(c,tipo){cached('fr_'+tipo,x=>{x.fillStyle='#0b070a';
 if(tipo==='parede'){x.fill(blob([[-300,-300],[110,-300],[55,500],[100,1100],[40,2300],[-300,2300]]))}
 if(tipo==='folhas'){for(let i=0;i<60;i++){x.fill(oval(1130-rnd(i)*250,-60+rnd(i+1)*460,70,20,rnd(i+2)*3))}}
 if(tipo==='coluna'){x.fillRect(965,-300,420,2600)}
 if(tipo==='jarro'){x.fill(blob([[-150,1530],[40,1480],[200,1600],[240,1850],[100,2150],[-150,2150]]));x.fillRect(-10,1420,100,120)}
 },16)(c)}
// MÃOS DA TESTEMUNHA (câmera em 1ª pessoa)
function maoGuarda(c,x,y,s,flip=1){c.save();c.translate(x,y);c.scale(s*flip,s);const K=['#a8704c','#754a31'];
 S(c,limb(-40,120,-260,640,170,260),'#3f4a3a','#283026',{off:36});S(c,limb(-62,170,-100,255,190,200),'#6b4526','#432a16',{off:20});
 S(c,blob([[-110,-40],[-20,-95],[90,-70],[105,60],[20,150],[-105,120]]),...K,{off:30});
 for(let i=0;i<4;i++)S(c,limb(-40,-72+i*52,112,-62+i*54,56,50),...K,{off:13});S(c,limb(-60,-60,35,-125,66,50),...K,{off:14});c.restore()}

// ===== ADIÇÕES DO EP2 (reutilizáveis) =====
LUZES.dia={dir:1,rim:'#fff0c4',tint:'#d9a45f',a:.22,glow:'255,225,160'};
LUZES.templo={dir:-1,rim:'#ffe2a0',tint:'#c9904f',a:.26,glow:'255,215,140'};
LUZES.deserto={dir:1,rim:'#ffb070',tint:'#8a4a40',a:.32,glow:'255,160,100'};
function chaoPerto(c,y=1500){chao(c,y,'#35314a','#252238')}
// noite de Belém (copiado do ep01 para reuso)
function ruaFundo(c,t,C){cam(c,C,.25,()=>{ceu(c,'#070b1e','#26355c',150,t);lua(c,200,300,70);colinas(c,1000,'#202c4c',3)});
 cam(c,C,.55,()=>{cached('vila',x=>{for(const[a,b,w,h]of[[-250,1130,330,380],[60,1100,250,300],[330,1120,300,460],[660,1095,230,330],[900,1130,380,420]])casa(x,a,b,w,h,'#3d3c58','#282841',true)},2)(c);nevoa(c,t,1060,.16)})}
function vistaPortao(c,t,C,aberto,trk,dentro){cam(c,C,.2,()=>{ceu(c,'#070b1e','#26355c',150,t);lua(c,760,640,52);colinas(c,1010,'#222f52',7,130);colinas(c,1090,'#18213d',2,60);chao(c,1130,'#2c3050','#1d2038');
   c.fillStyle='#46496a';c.fill(poly([[505,1100],[570,1100],[830,1800],[230,1800]]));nevoa(c,t,1120,.26);if(trk)pegadas(c,13,505,1710,540,1130)});
 if(dentro)cam(c,C,.2,dentro);
 cam(c,C,1,()=>{portao(c,{aberto})})}
function poeira(c,x,y,r,a,rgb='175,145,108'){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
// silhuetas (multidão, viajante, soldado) — baratas de desenhar
function silhueta(c,x,y,s,cor,v=0){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=cor;
 c.fill(blob([[-46,0],[-40,-230],[-26,-400],[0,-420],[26,-400],[40,-230],[46,0],[0,10]]));c.fill(oval(0,-462,36,40));
 if(v%3==0)c.fill(blob([[-58,-430],[0,-520],[58,-430],[50,-330],[-50,-330]]));
 if(v%3==1)c.fillRect(46,-430,8,430);
 if(v%4==2)c.fill(blob([[30,-380],[110,-340],[100,-220],[30,-230]]));c.restore()}
function silhuetaSoldado(c,x,y,s,t,k=0){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#161020';
 c.fill(blob([[-52,0],[-46,-240],[-30,-410],[0,-430],[30,-410],[46,-240],[52,0],[0,12]]));c.fill(oval(0,-470,38,40));
 c.fill(blob([[-48,-480],[0,-560],[48,-480],[40,-440],[-40,-440]]));c.fill(blob([[-8,-540],[12,-610],[26,-540]]));
 c.fillRect(62,-720,9,720);c.fill(poly([[66,-790],[84,-715],[48,-715]]));c.restore()}
function multidao(c,t,o){const{y=1150,s=.5,dir=1,n=14,seed=0,vel=40,cor='#3a2c34',cor2='#4a3a40',x0=-300,x1=1400}=o,R=x1-x0;
 for(let i=0;i<n;i++){const x=x0+((rnd(seed+i)*R+dir*vel*t*(.7+.6*rnd(seed+i+50)))%R+R)%R,ss=s*(.8+.4*rnd(seed+i+3)),bob=Math.abs(Math.sin(t*5+i*2))*9*ss;silhueta(c,x,y+rnd(seed+i+9)*90*s-bob,ss,i%2?cor:cor2,i)}}
function cajado(c,x,y){S(c,limb(x,y-1500,x+6,y+260,26,24),'#8a5a32','#573619',{off:8,lw:6})}
// dia: céu, Jerusalém (muralha + Templo dourado), salão e escadaria do Templo, deserto
function ceuDia(c,t){ceu(c,'#7ea3c9','#f4d9a4');glow(c,800,380,700,'255,235,180',.55);for(let i=0;i<5;i++){const x=((rnd(i)*1800+t*8*(.5+rnd(i+3)))%1900)-400;c.fillStyle='rgba(255,240,215,.22)';c.fill(oval(x,200+rnd(i+1)*500,260,34))}}
function cidadeFundo(c,t,C){cam(c,C,.2,()=>{ceuDia(c,t);colinas(c,1000,'#cfa972',7,110)});
 cam(c,C,.4,()=>{S(c,poly([[250,1060],[330,760],[1000,760],[1100,1060]]),'#d9c59a','#a28d66',{off:40});S(c,poly([[420,760],[420,520],[900,520],[900,760]]),'#e9d9b0','#b3a07a',{off:36});
   S(c,poly([[470,520],[470,430],[850,430],[850,520]]),'#e4b94d','#a77a22',{off:30});for(let i=0;i<9;i++)line(c,[[480+i*42,430],[480+i*42,395]],6,'#d8c070')});
 cam(c,C,.6,()=>{for(let i=0;i<8;i++)casa(c,-300+i*230,1200-rnd(i+4)*60,210,160+rnd(i)*160,'#d2b78a','#9c8560',false);
   S(c,poly([[-500,1260],[1600,1260],[1600,1070],[-500,1070]]),'#cdb084','#957d57',{off:30});for(let x=-500;x<1600;x+=90)S(c,poly([[x,1070],[x+50,1070],[x+50,1030],[x,1030]]),'#cdb084','#957d57',{off:10,lw:5})})}
function fundoDia(c,t,C){cidadeFundo(c,t,C);cam(c,C,.9,()=>{chao(c,1380,'#c9ad7d','#9f8458')});cam(c,C,.6,()=>{multidao(c,t,{y:1480,s:.8,dir:1,n:9,seed:11,vel:30,x0:-300,x1:1400,cor:'#6a523c',cor2:'#7a5e46'})})}
function vistaPortaoDia(c,t,C,o={}){const{aberto=.95,fluxo=1,n=12,dentro=null}=o;
 cam(c,C,.2,()=>{ceuDia(c,t);colinas(c,1010,'#cfa972',7,130);colinas(c,1090,'#b8935f',2,60);chao(c,1130,'#c9ad7d','#a08559');c.fillStyle='#dcc89c';c.fill(poly([[505,1100],[570,1100],[830,1800],[230,1800]]));nevoa(c,t,1120,.22,'255,230,190')});
 cam(c,C,.6,()=>{multidao(c,t,{y:1290,s:.42,dir:fluxo,n:n,seed:3,vel:22,x0:-100,x1:1200,cor:'#6b543e',cor2:'#7a5f48'})});
 cam(c,C,1,()=>{multidao(c,t,{y:1450,s:.8,dir:fluxo,n:Math.ceil(n/2),seed:21,vel:34,x0:230,x1:860,cor:'#5a4533',cor2:'#6b5340'});if(dentro)dentro();portao(c,{aberto})})}
function coluna(c,x,y0,y1,w,cor='#a08a68',som='#6b5841'){S(c,poly([[x-w/2,y0],[x+w/2,y0],[x+w/2+4,y1],[x-w/2-4,y1]]),cor,som,{off:w*.4,lw:6});for(let i=-1;i<=1;i++)line(c,[[x+i*w*.22,y0+30],[x+i*w*.22+i,y1-30]],3,som);
 S(c,poly([[x-w*.75,y0-34],[x+w*.75,y0-34],[x+w*.6,y0+8],[x-w*.6,y0+8]]),cor,som,{off:8,lw:6});S(c,poly([[x-w*.7,y1],[x+w*.7,y1],[x+w*.6,y1+30],[x-w*.6,y1+30]]),cor,som,{off:8,lw:6})}
function salao(c,t,C,hz=900){
 cam(c,C,.3,()=>{ceu(c,'#2e2119','#7a5a3c');pedras(c,-500,-300,1600,hz,'#a38962','#65503a');
  for(const[x,an]of[[120,1.1],[540,1.57],[960,2.05]]){S(c,poly([[x-62,120],[x+62,120],[x+62,500],[x-62,500]]),'#ffeab6','#f0cf84',{rim:false,lw:8});glow(c,x,320,420,'255,225,150',.35);line(c,[[x,120],[x,500]],6);line(c,[[x-62,310],[x+62,310]],6);raios(c,t,x,330,an,1500,'255,225,150',.06,3)}});
 cam(c,C,.6,()=>{for(const x of[-40,330,750,1120])coluna(c,x,-300,hz+40,120)});
 cam(c,C,1,()=>{S(c,poly([[-700,hz],[1800,hz],[1800,2500],[-700,2500]]),'#826a4a','#58472f',{off:34});for(let i=1;i<8;i++){const y=hz+Math.pow(i,1.7)*22;line(c,[[-700,y],[1800,y]],4,'#4a3b29')}for(let i=-9;i<=9;i++)line(c,[[540+i*60,hz],[540+i*290,2500]],4,'#4a3b29')})}
function banco(c,x,y,w){S(c,poly([[x-w/2,y],[x+w/2,y],[x+w/2+14,y+40],[x-w/2-14,y+40]]),'#b99b70','#7e6a4b',{off:16,lw:6});S(c,poly([[x-w/2-14,y+40],[x+w/2+14,y+40],[x+w/2+14,y+130],[x-w/2-14,y+130]]),'#8d724e','#5a472f',{off:22,lw:6})}
function temploFora(c,t,C){cam(c,C,.2,()=>{ceuDia(c,t)});
 cam(c,C,.55,()=>{pedras(c,-500,120,1600,1500,'#d4c19a','#97845f');S(c,poly([[-500,120],[1600,120],[1600,0],[-500,0]]),'#e6bd52','#a57a22',{off:30});
   for(const x of[40,290,790,1040])coluna(c,x,160,1420,140,'#e9d9b3','#ad9a72');
   S(c,poly([[410,1420],[410,820],[470,700],[610,700],[670,820],[670,1420]]),'#21150e',null,{rim:false,lw:12});glow(c,540,1100,520,'255,200,110',.35)});
 cam(c,C,1,()=>{for(let i=0;i<8;i++){const y=1420+i*105,hw=440+i*58;S(c,poly([[540-hw,y],[540+hw,y],[540+hw+30,y+105],[540-hw-30,y+105]]),'#dcc9a2','#a39069',{off:18,lw:6});line(c,[[540-hw,y+4],[540+hw,y+4]],6,'#f3e6c4')}
   multidao(c,t,{y:1620,s:.62,n:6,seed:40,vel:6,x0:80,x1:1000,cor:'#4a3a30',cor2:'#58463a'})})}
function desertoVista(c,t,C){cam(c,C,.15,()=>{ceu(c,'#241c3d','#d98a52',90,t);glow(c,760,1000,900,'255,170,100',.5);S(c,oval(760,1010,95,95),'#ffd9a0','#f0b070',{rim:false,off:10,lw:3})});
 cam(c,C,.35,()=>{colinas(c,1130,'#6a3a46',11,200)});cam(c,C,.6,()=>{colinas(c,1330,'#8a4a3c',17,130);nevoa(c,t,1300,.2,'255,170,120')});cam(c,C,1,()=>{chao(c,1500,'#b3714a','#7d4a32')})}
// lança do soldado (usar em atras:(c,m)=>lanca(c,m[1]))
function lanca(c,m){const[x,y]=m;S(c,limb(x+10,y-560,x-6,y+380,24,24),'#6b4526','#432a16',{off:8,lw:6});S(c,poly([[x+11,y-680],[x+44,y-585],[x+12,y-540],[x-22,y-585]]),'#b9bec9','#737887',{off:12,lw:6})}
