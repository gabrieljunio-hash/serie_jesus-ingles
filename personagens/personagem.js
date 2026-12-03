// PERSONAGENS: um boneco em peças + fichas fixas. Nunca redesenhar; novos = nova ficha.
const FICHAS={
 jose:   {pele:['#c98d62','#9c6442'],tunica:['#8a7250','#604c34'],manto:['#7a3f2c','#52291d'],faixa:'#3d2a1c',cabelo:['#3a251a','#24160f'],barba:true,veu:false,larg:1.05},
 maria:  {pele:['#d9a078','#ad7452'],tunica:['#b9a98c','#8a7b62'],manto:['#2f5483','#1f3759'],faixa:'#6b5238',cabelo:['#2c1a12','#1a0f0a'],veu:true,fem:true,larg:.92},
 soldado:{pele:['#b97f58','#89593b'],tunica:['#7d231f','#521412'],manto:['#4a1514','#2e0c0c'],faixa:'#2b1a10',cabelo:['#1d120c','#100906'],barba:'curta',elmo:true,armadura:['#8b8f98','#555966'],larg:1.15},
 herodes:{pele:['#c4895e','#935f3f'],tunica:['#5b1f52','#3a1235'],manto:['#8c1f26','#5c1218'],faixa:'#d6a62e',cabelo:['#6e6258','#463d36'],barba:true,coroa:true,larg:1.2},
 viajante:{pele:['#a9744f','#7c5136'],tunica:['#53648a','#37445f'],manto:['#8a5a2a','#5e3c1a'],faixa:'#c9a14a',cabelo:['#2a1b10','#180f09'],barba:true,veu:true,larg:1},
};
// POSE = só ângulos (graus). bL/bR = braço, aL/aR = antebraço (relativo), perna = passada, cab = inclinação
const POSES={
 empe:   {bL:8,aL:4,bR:8,aR:4,perna:0,cab:0,inc:0},
 andando:{bL:20,aL:-25,bR:14,aR:-12,perna:1,cab:2,inc:3},
 pedindo:{bL:30,aL:-112,bR:12,aR:-6,perna:0,cab:-5,inc:4},
 colo:   {bL:22,aL:-100,bR:22,aR:-108,perna:0,cab:6,inc:1},
 puxando:{bL:55,aL:-20,bR:10,aR:-8,perna:1,cab:0,inc:4},
 lanca:  {bL:10,aL:0,bR:45,aR:-95,perna:0,cab:0,inc:0},
 punho:  {bL:10,aL:0,bR:25,aR:-135,perna:0,cab:3,inc:0},
};
const poseLerp=(a,b,k)=>{const o={};for(const n in a)o[n]=lerp(a[n],b[n],k);return o};
// ROSTO: medo, desconf, bravo, boca(0..1), olhar(-1..1), yaw(-1..1)
function piscar(t,seed){const per=2.6+rnd(seed)*1.8,f=(t+rnd(seed+1)*per)%per;return f<.13?1-Math.abs(f-.065)/.065:0}
function cabeca(c,F,face,t){
 const f=Object.assign({medo:0,desconf:0,bravo:0,boca:0,olhar:0,yaw:0,olhoY:0},face),y=f.yaw*55;
 // orelhas e crânio
 if(!F.veu&&!F.elmo){S(c,oval(-98+y*.3,12,18,28),F.pele[0],F.pele[1]);S(c,oval(98+y*.3,12,18,28),F.pele[0],F.pele[1])}
 const rosto=blob([[-100,-90],[0,-128],[100,-90],[102,10],[82,82],[30,126],[-30,126],[-82,82],[-102,10]]);
 S(c,rosto,F.pele[0],F.pele[1],{off:26});
 c.save();c.translate(y,0);
 // olhos
 const bl=piscar(t,F.larg*10);
 for(const s of[-1,1]){const ex=s*43,ey=-6,h=(F.fem?17:14)*(1+f.medo*.5)*(1-f.bravo*.25)*(s<0?1-f.desconf*.35:1);
  if(bl>.75){line(c,[[ex-24,ey],[ex,ey+9],[ex+24,ey]],7)}else{
   const e=oval(ex,ey,25,Math.max(3,h*(1-bl)));c.fillStyle='#f3e9dc';c.fill(e);c.save();c.clip(e);
   const ix=ex+f.olhar*11;c.fillStyle='#3a2112';c.fill(oval(ix,ey+f.olhoY*6,12.5-f.medo*3,13.5-f.medo*3));c.fillStyle='#0c0605';c.fill(oval(ix,ey+f.olhoY*6,6,6.5));c.fillStyle='#fff';c.fill(oval(ix+L.dir*4,ey-4+f.olhoY*6,3.6,3.6));c.restore();
   c.strokeStyle=INK;c.lineWidth=4;c.stroke(e);line(c,[[ex-28,ey-2],[ex,ey-h*(1-bl)*2-3],[ex+28,ey-2]],F.fem?8:7)}
  const inY=-46-f.medo*20+f.bravo*20+(s<0?f.desconf*14:-f.desconf*8),outY=-46+f.medo*4-f.bravo*8+(s<0?f.desconf*10:-f.desconf*8);
  line(c,[[s*14,inY],[s*44,Math.min(inY,outY)-9],[s*76,outY]],F.fem?8:13,F.cabelo[1])}
 line(c,[[4,-4],[-L.dir*20,40],[6,45]],5,'#5d3524');
 // barba (acompanha menos o giro, para não descolar)
 c.save();c.translate(-y*.7,0);
 if(F.barba){const cur=F.barba==='curta';S(c,blob(cur?[[-82,52],[-35,50],[0,60],[35,50],[82,52],[62,108],[0,138],[-62,108]]:[[-96,30],[-45,56],[0,52],[45,56],[96,30],[90,105],[45,160],[0,180],[-45,160],[-90,105]]),F.cabelo[0],F.cabelo[1],{lw:6})}
 c.restore();c.save();c.translate(-y*.4,0);
 // boca
 const o=f.boca,my=80;
 if(o>.06){const m=blob([[-28,my-3],[0,my-8-o*3],[28,my-3],[17,my+7+o*24],[-17,my+7+o*24]]);c.fillStyle='#35100f';c.fill(m);c.strokeStyle=INK;c.lineWidth=5;c.stroke(m)}
 else line(c,[[-27,my+f.medo*4],[0,my-3+f.bravo*-5],[27,my+f.medo*4]],6);
 if(F.fem)line(c,[[-14,my+16],[0,my+21],[14,my+16]],4,'#8c4d3a');
 if(F.barba){line(c,[[-44,68],[0,50],[44,68]],12,F.cabelo[0])}
 c.restore();c.restore();
 // cabelo / véu / elmo / coroa
 if(F.veu){const p=new Path2D();p.addPath(blob([[-132,-60],[-90,-150],[0,-172],[90,-150],[132,-60],[140,80],[168,235],[92,250],[96,40],[78,-58],[0,-92],[-78,-58],[-96,40],[-92,250],[-168,235],[-140,80]]));S(c,p,F.manto[0],F.manto[1],{off:24});line(c,[[-76,-62],[0,-100],[76,-62]],12,F.tunica[0])}
 else if(!F.elmo){S(c,blob([[-114,10],[-122,-90],[-55,-152],[40,-155],[116,-96],[114,16],[88,-48],[40,-86],[-12,-72],[-66,-84],[-92,-36]]),F.cabelo[0],F.cabelo[1])}
 if(F.elmo){const A=F.armadura;
  S(c,blob([[-34,-190],[-12,-235],[40,-245],[75,-205],[30,-195],[0,-160]]),'#a32d24','#6d1a16');
  S(c,poly([[-118,-48],[-108,-120],[-60,-168],[0,-184],[60,-168],[108,-120],[118,-48],[60,-62],[0,-56],[-60,-62]]),A[0],A[1],{off:34});
  for(const s of[-1,1])S(c,poly([[s*114,-52],[s*80,-58],[s*76,20],[s*52,82],[s*80,92],[s*108,35]]),A[0],A[1],{off:14});
  line(c,[[-114,-62],[0,-76],[114,-62]],10,'#4a4d57')}
 if(F.coroa){S(c,poly([[-104,-90],[-116,-190],[-62,-142],[-34,-212],[0,-148],[34,-212],[62,-142],[116,-190],[104,-90],[0,-112]]),'#e0ac32','#9c701a',{off:20});S(c,oval(0,-124,13,16),'#b5222c','#6e1018',{lw:4})}
}
// manga contínua (sem emenda no cotovelo)
function manga(c,[a,b,d],cor){const p=new Path2D();p.moveTo(...a);p.quadraticCurveTo(lerp(b[0],(a[0]+d[0])/2,-.12),lerp(b[1],(a[1]+d[1])/2,-.12),...b);p.lineTo(...d);
 const q=new Path2D();q.moveTo(...a);q.lineTo(lerp(a[0],b[0],.82),lerp(a[1],b[1],.82));q.quadraticCurveTo(...b,lerp(b[0],d[0],.2),lerp(b[1],d[1],.2));q.lineTo(...d);
 c.save();c.lineCap='round';c.lineJoin='round';const tr=(w,col,dx=0,al=1)=>{c.globalAlpha=al;c.strokeStyle=col;c.lineWidth=w;c.save();c.translate(dx,0);c.stroke(q);c.restore()};
 tr(84,INK);tr(70,cor[1]);tr(48,cor[0],L.dir*9);tr(4,L.rim,L.dir*27,.65);c.restore()}
function mao(c,F,x,y,ang,s=1){c.save();c.translate(x,y);c.rotate(ang);c.scale(s,s);
 S(c,blob([[-27,-6],[-30,30],[-22,66],[-4,72],[14,68],[27,42],[27,-4],[0,-14]]),F.pele[0],F.pele[1],{off:12,lw:6});
 S(c,limb(22,8,40,38,22,16),F.pele[0],F.pele[1],{off:7,lw:5});
 line(c,[[-11,40],[-10,68]],4);line(c,[[6,42],[7,68]],4);c.restore()}
// desenha com o CENTRO DA CABEÇA em (x,y). extra(c, mãos) desenha objetos nos braços.
function personagem(c,nome,x,y,s,pose,face,t,o={}){
 const F=FICHAS[nome],w=F.larg,D=Math.PI/180;c.save();c.translate(x,y);c.scale(s,s);
 const resp=Math.sin(t*2.1+w*7)*3,passo=pose.perna*Math.sin(t*5.2),bob=-Math.abs(Math.cos(t*5.2))*10*pose.perna;c.translate(0,bob);
 // capa atrás
 S(c,blob([[-150*w,170],[0,130],[150*w,170],[215*w,620],[190*w,830],[-190*w,830],[-215*w,620]]),F.manto[1],'#140d10',{off:14});
 // pernas e pés
 for(const s2 of[-1,1]){const dx=s2*62+s2*passo*40,lift=Math.max(0,s2*passo)*30;S(c,limb(s2*55,640,dx,880-lift,82,50),F.pele[1],'#5a3724',{off:10});S(c,blob([[dx-34,862-lift],[dx+30,862-lift],[dx+52+s2*8,908-lift],[dx-48+s2*8,908-lift]]),'#4a2f1c','#2e1c10',{off:10})}
 c.save();c.translate(0,520);c.rotate(pose.inc*D*.5);c.translate(0,-520);
 const barra=F.elmo?700:820;
 S(c,blob([[-132*w,168+resp],[-55,128],[55,128],[132*w,168+resp],[112*w,330],[118*w,450],[(168+passo*18)*w,barra],[60,barra+22],[-60,barra+8],[(-168+passo*18)*w,barra],[-118*w,450],[-112*w,330]]),F.tunica[0],F.tunica[1],{off:44});
 line(c,[[-20,500],[-40-passo*20,650],[-58-passo*24,barra-20]],6);line(c,[[48,520],[62,650],[84,barra-26]],6);
 if(F.armadura){const A=F.armadura;S(c,blob([[-125*w,165],[-50,142],[0,160],[50,142],[125*w,165],[108*w,330],[102*w,455],[0,478],[-102*w,455],[-108*w,330]]),A[0],A[1],{off:40});for(let i=0;i<4;i++)line(c,[[-105,245+i*58],[0,262+i*58],[105,245+i*58]],7,'#3d404b');for(let i=-3;i<=3;i++)S(c,limb(i*34,480,i*43,590,30,34),'#6b4526','#432a16',{off:8,lw:5})}
 else S(c,blob([[-130*w,165],[-70,140],[-20,260],[-45,470],[-80,640],[-150*w,700],[-112*w,440]]),F.manto[0],F.manto[1],{off:18});
 S(c,poly([[-116*w,440],[116*w,440],[119*w,486],[-119*w,486]]),F.faixa,'#1e140c',{off:12,lw:5});
 // pescoço + cabeça
 S(c,limb(0,70,0,158,72,82),F.pele[1],'#6e442c',{off:12});
 line(c,[[-52,142],[0,188],[52,142]],9,INK);
 c.save();c.translate(0,110);c.rotate(pose.cab*D+Math.sin(t*1.3+w)*.012);c.translate(0,-110+resp*.5);if(!o.semCabeca){const hs=F.cab||1;c.save();c.translate(0,150);c.scale(hs,hs);c.translate(0,-150);cabeca(c,F,face,t);c.restore()}c.restore();
 // braços (ombro > cotovelo > mão)
 const maos=[];
 for(const s2 of[-1,1]){const k=s2<0?'L':'R',a1=pose['b'+k]*D,a2=a1+pose['a'+k]*D,sx=s2*128*w,sy=198+resp,ex=sx+s2*Math.sin(a1)*200,ey=sy+Math.cos(a1)*200,hx=ex+s2*Math.sin(a2)*172,hy=ey+Math.cos(a2)*172;maos.push([hx,hy,-s2*a2,sx,sy,ex,ey,s2])}
 const braco=m=>{const[hx,hy,an,sx,sy,ex,ey]=m;S(c,limb(lerp(ex,hx,.6),lerp(ey,hy,.6),hx,hy,40,34),F.pele[0],F.pele[1],{off:9,lw:6});manga(c,[[sx,sy],[ex,ey],[lerp(ex,hx,.76),lerp(ey,hy,.76)]],F.tunica);mao(c,F,hx,hy,an,.95);if(F.armadura)S(c,oval(sx,sy+6,66,52,m[7]*.4),F.armadura[0],F.armadura[1],{off:20})};
 if(o.atras)o.atras(c,maos);
 maos.forEach((m,i)=>{if(o.meio&&i===1){braco(m);return}braco(m)});
 if(o.extra)o.extra(c,maos);
 c.restore();c.restore();
}
// bebê enrolado (manta); mexe 0..1, maozinha 0..1
function bebe(c,t,x,y,mexe=0,hand=0){c.save();c.translate(x,y);c.rotate(-.18+Math.sin(t*9)*.03*mexe);
 const sw=Math.sin(t*7)*8*mexe;
 S(c,blob([[-175,-30],[-120,-95-sw],[0,-80],[130,-55+sw],[178,0],[110,70],[-20,92],[-140,62]]),'#d8c7a4','#a8956f',{off:26});
 S(c,oval(-105,-34,52,48),'#d9a078','#ad7452',{off:14,lw:6});
 line(c,[[-128,-38],[-117,-32],[-106,-38]],4);line(c,[[-97,-38],[-87,-32],[-77,-38]],4);line(c,[[-108,-12],[-101,-8],[-94,-12]],4);
 S(c,blob([[-170,-45],[-118,-108-sw],[-48,-80],[-62,-58],[-112,-78],[-150,-30]]),'#e6d7b6','#b5a27c',{off:14,lw:6});
 line(c,[[-60,-62],[10,20],[90,62]],7);line(c,[[20,-72],[60,0],[150,22]],6);
 if(hand>0){c.save();c.translate(-18+hand*8,8-hand*26);c.rotate(-2.55+Math.sin(t*3)*.07);const k=(.35+.65*ease(hand))*1.35;c.scale(k,k);
  const pk=['#e3ad86','#b77f5e'];S(c,limb(0,-5,0,45,36,28),...pk,{off:8,lw:5});
  [[-22,76,-.32],[-8,96,-.1],[9,95,.1],[23,80,.32]].forEach((d,i)=>S(c,limb(d[0]*.45,52,d[0]+Math.sin(t*2.5+i)*2,d[1],15,12),...pk,{off:4,lw:4}));
  S(c,limb(-10,36,-36,54,17,13),...pk,{off:4,lw:4});S(c,oval(0,51,23,22),...pk,{off:7,lw:4});c.restore();
  S(c,blob([[-75,20],[-30,-6],[20,2],[40,35],[-20,55]]),'#cdbb97','#a08d68',{off:12,lw:5})}
 c.restore()}

// ---- fichas do EP2 ----
FICHAS.jesus12={pele:['#c98d62','#9c6442'],tunica:['#e6dcc4','#b4a88a'],manto:['#8b6a4a','#5f4630'],faixa:'#7a5a3a',cabelo:['#4a2e1c','#2e1b10'],larg:.88,cab:1.14};
FICHAS.jose2=Object.assign({},FICHAS.jose,{cabelo:['#8d8780','#5f5a54'],tunica:['#7c6a4c','#58492f']});
FICHAS.maria2=Object.assign({},FICHAS.maria,{manto:['#2a4a74','#1b3150'],tunica:['#a89a80','#7d705a']});
FICHAS.mestre1={pele:['#c4906a','#946446'],tunica:['#e8e2d2','#b8b19c'],manto:['#2e4d7d','#1f3556'],faixa:'#2e4d7d',cabelo:['#e0dcd4','#aaa59c'],barba:true,larg:1.1};
FICHAS.mestre2={pele:['#b98562','#8a5c40'],tunica:['#d9cdb0','#a89b7e'],manto:['#6b2a3a','#471a26'],faixa:'#3d2a1c',cabelo:['#b5b0a8','#807b74'],barba:true,larg:1.18};
FICHAS.mestre3={pele:['#cf9a72','#a06c4a'],tunica:['#cfd0b8','#9fa088'],manto:['#3f5a3a','#293c27'],faixa:'#5a4a2a',cabelo:['#d0ccc4','#9a958c'],barba:true,larg:1.05};
POSES.agarrando={bL:30,aL:-112,bR:42,aR:-72,perna:0,cab:4,inc:3};
POSES.correndo={bL:55,aL:-70,bR:-35,aR:-60,perna:1.35,cab:2,inc:7};
