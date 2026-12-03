// EPISÓDIO = dados + lista de planos usando a biblioteca. Tempos em segundos DO ÁUDIO (T converte).
function episodio(D){
const{T,words,caps,dur}=preparar(D);
const nc=(c,t,luzY=0)=>{ceu(c,'#070b1e','#26355c',150,t)};
function ruaFundo(c,t,C){cam(c,C,.25,()=>{nc(c,t);lua(c,200,300,70);colinas(c,1000,'#202c4c',3)});
 cam(c,C,.55,()=>{cached('vila',x=>{for(const[a,b,w,h]of[[-250,1130,330,380],[60,1100,250,300],[330,1120,300,460],[660,1095,230,330],[900,1130,380,420]])casa(x,a,b,w,h,'#3d3c58','#282841',true)},2)(c);nevoa(c,t,1060,.16)})}
// portão visto de dentro, com estrada para o sul atrás
function vistaPortao(c,t,C,aberto,trk,dentro){cam(c,C,.2,()=>{nc(c,t);lua(c,760,640,52);colinas(c,1010,'#222f52',7,130);colinas(c,1090,'#18213d',2,60);chao(c,1130,'#2c3050','#1d2038');
   c.fillStyle='#46496a';c.fill(poly([[505,1100],[570,1100],[830,1800],[230,1800]]));nevoa(c,t,1120,.26);if(trk)pegadas(c,13,505,1710,540,1130)});
 if(dentro)cam(c,C,.2,dentro);
 cam(c,C,1,()=>{portao(c,{aberto})})}
const chaoPerto=(c,y=1500)=>chao(c,y,'#35314a','#252238');

const planos=[
// 1 gancho: tochas ao longe, câmera recua até a sua mão
{a:0,luz:'tocha',fade:0,draw(c,t,u,k,l){const C=camLerp([540,820,1.5],[540,960,1],ease(l*1.2));
  cam(c,C,.3,()=>{nc(c,t);colinas(c,980,'#1b2444',11,170);chao(c,1090,'#232440','#17182c');
   for(let i=0;i<6;i++){const x=170+(i%3)*250+(i>2?110:0),y=(i>2?1040:890)+u*18,s=(i>2?.29:.22)+u*.015;personagem(c,'soldado',x,y-125,s,Object.assign({},POSES.lanca,{perna:1}),{bravo:1},t+i*.37);tocha(c,t+i,x+60,y-80,.28)}nevoa(c,t,1130,.22)});
  cam(c,C,1,()=>{pedras(c,-400,-300,120,2100,'#3c3038','#251d25');pedras(c,960,-300,1500,2100,'#3c3038','#251d25');tocha(c,t,880,960,1.15);maoGuarda(c,860,1160,1.35,-1)})}},
// 2 o rosto da mãe e a criança
{a:2.85,luz:'lamparina',draw(c,t,u,k,l){const C=camLerp([540,900,1],[540,800,1.14],l);
  ruaFundo(c,t,C);cam(c,C,1,()=>{raios(c,t,-80,200,.75,1500,'255,200,120',.06);personagem(c,'maria',560,560,1.28,POSES.colo,{medo:.55,olhar:u<1.8?0:-.8},t,{extra:c=>bebe(c,t,0,375,.2,0)})});frente(c,'parede')}},
// 3 título
{a:6.64,luz:'madrugada',fade:.35,draw(c,t,u,k,l){const C=camLerp([540,900,1.12],[540,880,1],l);ceu(c,'#050818','#1d2a50',220,t);cam(c,C,.6,()=>{colinas(c,1500,'#121a33',5,200);for(let i=0;i<9;i++)casa(c,i*150-130,1620-rnd(i)*90,130,150+rnd(i+1)*120,'#171d35','#0e1226',i%3==0)});
  const a=prog(u,.3,.5)*(1-prog(u,1.35,1.65));if(a>0){texto(c,D.titulo[0],660,92,'#fff',a);texto(c,D.titulo[1],780,104,'#ff9a1f',a)}}},
// 4 você guarda o portão
{a:7.05,luz:'madrugada',draw(c,t,u,k,l){const C=camLerp([540,1000,1.22],[540,900,1.0],l);vistaPortao(c,t,C,0,false);
  cam(c,C,1,()=>{chaoPerto(c);lamparina(c,t,70,780);raios(c,t,150,760,.9,1100,'255,190,100',.05,3);tocha(c,t,940,900,1.25);maoGuarda(c,925,1120,1.3,-1);maoGuarda(c,130,1420,1.15,1)});frente(c,'jarro')}},
// 5 lembrança: os estrangeiros e a estrela
{a:9.5,luz:'sepia',draw(c,t,u,k,l){const sobe=prog(u,2.9,5.6),C={x:540+lerp(-60,50,l),y:lerp(1010,640,sobe),z:lerp(1.05,1.18,sobe)};
  cam(c,C,.25,()=>{ceu(c,'#4a2f2a','#e0a560',60,t);const sx=640,sy=300,p=1+.08*Math.sin(t*5);glow(c,sx,sy,420,'255,230,160',.5);
   S(c,poly([[sx,sy-130*p],[sx+18,sy-20],[sx+90*p,sy],[sx+18,sy+20],[sx,sy+175*p],[sx-18,sy+20],[sx-90*p,sy],[sx-18,sy-20]]),'#fff3c4','#f2cf7a',{rim:false,lw:5});raios(c,t,sx,sy,1.65,1300,'255,225,150',.06,5);colinas(c,1100,'#b57c48',21,190)});
  cam(c,C,.8,()=>{colinas(c,1330,'#8a5a34',31,110);for(let i=0;i<3;i++)camelo(c,t,200+i*310+u*14,1060+i%2*50,.72,i*2)});
  cam(c,C,1.15,()=>{colinas(c,1560,'#5a381f',41,90);nevoa(c,t,1450,.18,'255,210,150')})}},
// 6 estrela vira a chama do palácio
{a:16.5,luz:'palacio',fade:.8,draw(c,t,u,k,l){const C=camLerp([640,500,1.45],[540,900,1.04],ease(l*1.15));
  cam(c,C,.6,()=>{ceu(c,'#16060a','#4a1416');pedras(c,-400,-300,1500,1500,'#3d1d20','#271013');for(const x of[60,880])S(c,poly([[x,-200],[x+150,-200],[x+150,1500],[x,1500]]),'#5a2c2a','#391a1a',{off:46})});
  cam(c,C,1,()=>{S(c,poly([[270,1560],[285,620],[400,500],[540,455],[680,500],[795,620],[810,1560]]),'#6d4a1d','#442d10',{off:40});personagem(c,'herodes',540,800,.78,POSES.empe,{bravo:.8,olhar:Math.sin(u)*.5},t);
   c.fillStyle='rgba(15,0,4,.55)';c.fillRect(-400,-300,1900,2500);S(c,poly([[570,640],[700,640],[675,730],[595,730]]),'#8d6a2c','#59421a');tocha(c,t,635,540,.85);raios(c,t,640,500,2.0,1500,'255,100,50',.05)});frente(c,'coluna')}},
// 7 Herodes não divide
{a:19.05,luz:'palacio',draw(c,t,u,k,l){const C=camLerp([540,930,1],[540,820,1.16],l),fecha=prog(t,T(21.3),T(22.5));
  cam(c,C,.5,()=>{ceu(c,'#16060a','#3c1012');pedras(c,-400,-300,1500,2200,'#331619','#210c0f');tocha(c,t,90,560,.9);tocha(c,t,990,560,.9)});
  cam(c,C,1,()=>{raios(c,t,1150,100,2.2,1700,'255,110,60',.07);personagem(c,'herodes',540,630,1.35,poseLerp(POSES.empe,POSES.punho,fecha),{bravo:.5+.5*fecha,desconf:.7,olhar:lerp(-.8,0,fecha)},t,
   {extra:(c,m)=>{const[x,y]=m[1];S(c,oval(x-8,y-30-6*fecha,16,11),'#ffd34d','#a97c18',{lw:5,off:6});S(c,oval(x-8,y-34-6*fecha,7,7),'#c0222e','#6e1018',{lw:3})}})})}},
// 8 uma porta se abre
{a:23.55,luz:'madrugada',draw(c,t,u,k,l){const C=camLerp([480,920,1],[600,900,1.18],l),ab=prog(t,T(26.1),T(27.2));
  ruaFundo(c,t,C);cam(c,C,1,()=>{casa(c,180,1520,760,1060,'#55516e','#37334d',false);
   const door=poly([[450,1520],[450,820],[500,760],[620,760],[670,820],[670,1520]]);S(c,door,'#150f18',null,{rim:false,lw:12});
   c.save();c.clip(door);if(ab>0){c.fillStyle='#e89a45';c.fillRect(450,740,220,800);personagem(c,'jose',560,900,.55,POSES.empe,{},t);c.fillStyle='rgba(60,25,5,.35)';c.fillRect(450,740,220,800)}
   const w=220*(1-ab*.86);S(c,poly([[450,760],[450+w,760+ab*40],[450+w,1520-ab*25],[450,1520]]),'#6b432a','#432918');for(let i=1;i<4;i++)line(c,[[450+w*i/4,770],[450+w*i/4,1510]],5);c.restore();
   if(ab>0){glow(c,610,1200,520,'255,180,80',.28*ab);raios(c,t,590,1000,1.15,900,'255,190,100',.09*ab,3)}chaoPerto(c)});frente(c,'parede')}},
// 9 homem, jumento e a jovem mãe
{a:27.5,luz:'madrugada',draw(c,t,u,k,l){const C=camLerp([620,930,1.14],[450,930,1.02],prog(u,1.2,5)),v=prog(u,0,5.5),atrasM=prog(t,T(29.4),T(31));
  ruaFundo(c,t,C);cam(c,C,1,()=>{chaoPerto(c,1480);
   personagem(c,'maria',lerp(90,200,atrasM),760,.82,Object.assign({},POSES.colo,{perna:.5}),{medo:.4,olhar:atrasM*.4},t,{extra:c=>bebe(c,t,0,375,.15,0)});
   jumento(c,t,lerp(540,570,v),1220,.84);
   personagem(c,'jose',lerp(800,850,v),lerp(660,690,v),lerp(.9,.96,v),Object.assign({},POSES.puxando,{perna:.55}),{medo:.35,olhar:Math.sin(u*1.4)*.8},t,{extra:(c,m)=>{const[x,y]=m[0];line(c,[[x,y+30],[x-190,y+140],[-370,330]],15,INK);line(c,[[x,y+30],[x-190,y+140],[-370,330]],8,'#a27c4d')}});
   nevoa(c,t,1500,.2)});frente(c,'folhas')}},
// 10 o pedido
{a:33.35,luz:'lamparina',draw(c,t,u,k,l){const C=camLerp([540,930,1],[540,780,1.17],l);ruaFundo(c,t,C);
  cam(c,C,1,()=>{raios(c,t,-100,300,.55,1500,'255,190,110',.07);const sonho=prog(t,T(37.1),T(37.8));
   personagem(c,'jose',540,610,1.34,poseLerp(POSES.empe,POSES.pedindo,prog(u,0,1.4)),{medo:.8,boca:boca(t,words,34.8,36.7),olhar:t>T(39.1)&&t<T(40)?-.9:0},t)});frente(c,'jarro')}},
// 11 a manta se mexe, a mãozinha
{a:40.15,luz:'lamparina',fade:.9,draw(c,t,u,k,l){const mx=prog(t,T(40.6),T(41.1)),hd=prog(t,T(42.5),T(43.7)),z=prog(t,T(41.5),T(45.3));
  const C={x:lerp(540,525,z),y:lerp(880,905,z),z:lerp(1,1.62,z)};ruaFundo(c,t,C);
  cam(c,C,1,()=>{personagem(c,'maria',540,550,1.25,POSES.colo,{medo:.3*(1-hd),olhar:0,olhoY:1},t,{extra:c=>bebe(c,t,0,365,mx*(1-hd*.6),hd)});raios(c,t,1180,350,2.55,1500,'255,205,130',.08);glow(c,520,1010,420,'255,200,120',.2*hd)})}},
// 12 você levanta a tranca / eles somem para o Egito
{a:45.05,luz:'madrugada',fade:.8,draw(c,t,u,k,l){const sobe=prog(t,T(45.3),T(46.3)),abre=prog(t,T(46.0),T(47.2)),vai=clamp((t-T(46.4))/(T(49.05)+1.5-T(46.4)));
  const C=camLerp([540,930,1.06],[540,1000,1.24],l);
  vistaPortao(c,t,C,abre,false,()=>{if(abre>.15){const s=lerp(.5,.15,ease(vai)),y=lerp(1130,960,ease(vai)),x=540+Math.sin(vai*3)*14;c.save();c.globalAlpha=1-prog(vai,.75,1);
     personagem(c,'maria',x+170*s,y-30*s,s,Object.assign({},POSES.empe,{perna:1}),{},t);personagem(c,'jose',x-290*s,y-80*s,s*1.04,Object.assign({},POSES.andando),{},t+.4);jumento(c,t,x+40*s,y+470*s,s*.95);c.restore();nevoa(c,t,1150,.12+.3*vai)}});
  cam(c,C,1,()=>{chaoPerto(c,1560);const by=lerp(1070,420,sobe),fora=prog(t,T(46.1),T(46.7));
   if(fora<1){c.save();c.translate(-fora*1100,0);S(c,poly([[110,by],[970,by-8],[970,by+82],[110,by+90]]),'#845535','#55351f',{off:30});for(const x of[220,860])S(c,poly([[x,by-14],[x+50,by-14],[x+50,by+100],[x,by+100]]),'#55525a','#34323a');maoGuarda(c,330,by+150,1.1,1);maoGuarda(c,750,by+145,1.1,-1);c.restore()}})}},
// 13 atrás de você (você se vira: rua escura)
{a:49.1,luz:'madrugada',fade:.9,draw(c,t,u,k,l){const vira=prog(t,T(49.3),T(50.5)),C={x:lerp(160,600,vira),y:920,z:lerp(1.1,1.2,l)};
  ruaFundo(c,t,C);cam(c,C,1,()=>{chaoPerto(c,1480);c.fillStyle=`rgba(2,3,10,${.5})`;c.fillRect(-700,-500,2500,2800)});
  cam(c,C,1,()=>{tocha(c,t,C.x+330,1020,1.1);maoGuarda(c,C.x+315,1230,1.2,-1)})}},
// 14 CORTE SECO: metal, soldados
{a:50.99,luz:'tocha',fade:0,draw(c,t,u,k,l){const imp=Math.exp(-u*5),C={x:540,y:900,z:1.04+.14*imp+.07*l};
  ruaFundo(c,t,C);cam(c,C,1,()=>{chaoPerto(c,1520);for(const[x,y,s]of[[150,730,.74],[950,720,.76]])personagem(c,'soldado',x,y,s,POSES.lanca,{bravo:1},t+x,{atras:(c,m)=>lanca(c,m[1])});
   personagem(c,'soldado',540,620,1.08,POSES.lanca,{bravo:1,olhar:0},t,{atras:(c,m)=>lanca(c,m[1])});tocha(c,t,80,900,.9);raios(c,t,60,850,.1,1500,'255,130,60',.06)});
  if(u<.18){c.fillStyle=`rgba(255,235,210,${.5*(1-u/.18)})`;c.fillRect(0,0,W,H)}}},
// 15 tão perto
{a:53.5,luz:'tocha',draw(c,t,u,k,l){const perto=prog(u,0,3),C={x:540,y:800,z:1+.1*l};
  ruaFundo(c,t,C);cam(c,C,1,()=>{const s=lerp(1.7,2.35,perto);personagem(c,'soldado',540,lerp(690,720,perto),s,POSES.empe,{bravo:1,desconf:.5,olhar:Math.sin(u*1.3)*.4*(t<T(57)?1:0),boca:boca(t,words,57.1,58.7)},t);
   for(let i=0;i<3;i++){const q=((u*.7+i*.33)%1);if(t>T(54.5)&&t<T(57))glow(c,540+(i-1)*40+q*60,950+q*130,60+q*150,'210,220,255',.17*(1-q))}raios(c,t,1200,500,2.9,1500,'255,140,60',.06)})}},
// 16 atrás dele, as pegadas
{a:59.0,luz:'madrugada',fade:.7,draw(c,t,u,k,l){const foco=prog(t,T(59.8),T(61.2))*(1-prog(t,T(62.1),T(63.2))),vira=prog(t,T(62.8),T(65.3));
  const C={x:lerp(540,560,foco),y:lerp(900,1120,foco),z:lerp(1.04,1.2,foco)+.05*vira};
  vistaPortao(c,t,C,.93,true);
  cam(c,C,1,()=>{const x=lerp(290,310,prog(t,T(62.2),T(65)));personagem(c,'soldado',x,lerp(660,640,vira),1.0,POSES.empe,{bravo:1,desconf:.8,yaw:-.7*vira,olhar:-vira},t,{atras:null});
   tocha(c,t,985,900,1.05);maoGuarda(c,975,1100,1.2,-1)})}},
// 17 fim
{a:65.35,luz:'madrugada',fade:.8,draw(c,t,u,k,l){ceu(c,'#04060f','#18223f',200,t);cam(c,camLerp([540,960,1],[540,960,1.12],l),1,()=>{colinas(c,1560,'#0e1428',9,170);pegadas(c,9,540,1850,560,1480);nevoa(c,t,1520,.18)});
  const a=prog(u,.1,.6);texto(c,'WHAT DO YOU SAY?',620,80,'#fff',a);texto(c,'Comment below',730,48,'#cdd8f5',a,600);
  const b=prog(t,T(65.5),T(65.9));texto(c,'FOLLOW FOR',900,88,'#fff',b);texto(c,'PART TWO',1010,112,'#ff9a1f',b);
  texto(c,'Inspired by the Gospels (Matthew 2).',1390,34,'#aab4cf',a,600);texto(c,'Some characters and dialogue are dramatized.',1445,34,'#aab4cf',a,600)}},
];
planos.forEach(p=>p.t0=p.a===0?0:T(p.a));planos.forEach((p,i)=>p.t1=i+1<planos.length?planos[i+1].t0:dur);
const capsV=caps.filter(q=>q.a<T(65.3));
const cv=document.getElementById('c').getContext('2d');
return{dur,planos,words,T,render(t){montar(cv,t,planos);legenda(cv,t,capsV,D.chaves)}};
}
function lanca(c,m){const[x,y]=m;S(c,limb(x+10,y-560,x-6,y+380,24,24),'#6b4526','#432a16',{off:8,lw:6});S(c,poly([[x+11,y-680],[x+44,y-585],[x+12,y-540],[x-22,y-585]]),'#b9bec9','#737887',{off:12,lw:6})}
// CAPA
function capa(D){const E=episodio(D),c=document.getElementById('c').getContext('2d');E.render(E.T(44.9));
 L=LUZES.lamparina;montar(c,E.T(44.8),E.planos);texto(c,'THE NIGHT HE',1290,100);texto(c,'DISAPPEARED',1420,124,'#ff9a1f');texto(c,'EPISODE 1',190,52)}
