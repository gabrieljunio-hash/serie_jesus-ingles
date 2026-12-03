// MOTOR: desenho com acabamento, câmera, partículas, legenda. Não muda entre episódios.
const W=1080,H=1920,INK='#120c10';
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,k)=>a+(b-a)*k;
const ease=k=>{k=clamp(k);return k*k*(3-2*k)};
const prog=(t,a,b)=>ease((t-a)/(b-a));
const rnd=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)};
// LUZ da cena: um conjunto de poucos números
const LUZES={
 madrugada:{dir:-1,rim:'#9cc4ff',tint:'#5c76b8',a:.34,glow:'120,160,255'},
 tocha:    {dir:1, rim:'#ffb657',tint:'#c0643a',a:.24,glow:'255,150,60'},
 lamparina:{dir:-1,rim:'#ffd27a',tint:'#b9783f',a:.20,glow:'255,190,90'},
 sepia:    {dir:1, rim:'#ffe6ae',tint:'#c99a5b',a:.38,glow:'255,215,140'},
 palacio:  {dir:1, rim:'#ff6a45',tint:'#8c2f2a',a:.36,glow:'255,80,40'},
};
let L=LUZES.madrugada;
function P(d){return new Path2D(d)}
function poly(pts,close=true){const p=new Path2D();pts.forEach((q,i)=>i?p.lineTo(q[0],q[1]):p.moveTo(q[0],q[1]));if(close)p.closePath();return p}
// curva suave por pontos
function blob(pts){const p=new Path2D(),n=pts.length,m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];let s=m(pts[n-1],pts[0]);p.moveTo(...s);for(let i=0;i<n;i++){const e=m(pts[i],pts[(i+1)%n]);p.quadraticCurveTo(pts[i][0],pts[i][1],...e)}p.closePath();return p}
function oval(x,y,rx,ry,rot=0){const p=new Path2D();p.ellipse(x,y,rx,ry,rot,0,7);return p}
function limb(x1,y1,x2,y2,w1,w2){const a=Math.atan2(y2-y1,x2-x1),p=new Path2D();p.arc(x1,y1,w1/2,a+Math.PI/2,a+Math.PI*1.5);p.arc(x2,y2,w2/2,a-Math.PI/2,a+Math.PI/2);p.closePath();return p}
// ACABAMENTO: cel shading em dois tons + luz de recorte + contorno de nanquim
function S(c,path,base,shade,o={}){
 const off=o.off??22,d=L.dir;
 c.save();c.fillStyle=shade||base;c.fill(path);c.clip(path);
 if(shade){c.save();c.translate(d*off,-off*.4);c.fillStyle=base;c.fill(path);c.restore()}
 if(o.rim!==false){c.save();c.translate(-d*(o.rw??7),3);c.strokeStyle=L.rim;c.globalAlpha*=.8;c.lineWidth=6;c.stroke(path);c.restore()}
 c.restore();
 if(o.ink!==false){c.strokeStyle=INK;c.lineWidth=o.lw??7;c.lineJoin='round';c.lineCap='round';c.stroke(path)}
}
function line(c,pts,w=5,col=INK){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(...pts[0]);if(pts.length===3)c.quadraticCurveTo(...pts[1],...pts[2]);else pts.slice(1).forEach(q=>c.lineTo(...q));c.stroke()}
function glow(c,x,y,r,rgb,a){c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${rgb},${a})`);g.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
// raios de luz em faixas + poeira dentro
function raios(c,t,x,y,ang,len,rgb,a=.07,n=4){c.save();c.globalCompositeOperation='lighter';
 for(let i=0;i<n;i++){const an=ang+(i-(n-1)/2)*.17,w=.035+.025*rnd(i);c.fillStyle=`rgba(${rgb},${a*(.8+.2*Math.sin(t*.9+i*2))})`;c.fill(poly([[x,y],[x+Math.cos(an-w)*len,y+Math.sin(an-w)*len],[x+Math.cos(an+w)*len,y+Math.sin(an+w)*len]]))}
 for(let i=0;i<70;i++){const an=ang+(rnd(i)-.5)*n*.18,r=((rnd(i+9)+t*.008*(.5+rnd(i+3)))%1)*len*.85+60;c.fillStyle=`rgba(${rgb},${.25+.35*rnd(i+5)})`;c.beginPath();c.arc(x+Math.cos(an)*r+Math.sin(t*.7+i)*14,y+Math.sin(an)*r+Math.cos(t*.5+i)*12,1.5+rnd(i+7)*3,0,7);c.fill()}
 c.restore()}
// câmera: foco (fx,fy) no centro da tela com zoom z. k = paralaxe (1 = plano principal)
function cam(c,C,k,fn){c.save();const z=1+(C.z-1)*k;c.translate(W/2,H/2);c.scale(z,z);c.translate(-(W/2+(C.x-W/2)*k),-(H/2+(C.y-H/2)*k));fn();c.restore()}
const camLerp=(a,b,k)=>({x:lerp(a[0],b[0],k),y:lerp(a[1],b[1],k),z:lerp(a[2],b[2],k)});
const _cache={};
function cached(key,fn,blur=0,pad=300){if(!_cache[key]){const a=document.createElement('canvas');a.width=W+2*pad;a.height=H+2*pad;const x=a.getContext('2d');x.translate(pad,pad);const old=L;fn(x);L=old;
  if(blur){const b=document.createElement('canvas');b.width=a.width;b.height=a.height;const y=b.getContext('2d');y.filter=`blur(${blur}px)`;y.drawImage(a,0,0);_cache[key]=b}else _cache[key]=a}
 return c=>c.drawImage(_cache[key],-pad,-pad)}
let _grain,_vig;
function acabamento(c,t){
 c.save();c.globalCompositeOperation='soft-light';c.globalAlpha=L.a;c.fillStyle=L.tint;c.fillRect(0,0,W,H);c.restore();
 if(!_vig){_vig=document.createElement('canvas');_vig.width=W;_vig.height=H;const x=_vig.getContext('2d'),g=x.createRadialGradient(W/2,H*.42,520,W/2,H*.48,1250);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.78)');x.fillStyle=g;x.fillRect(0,0,W,H);
  _grain=[0,1,2,3,4,5].map(k=>{const a=document.createElement('canvas');a.width=a.height=360;const y=a.getContext('2d'),d=y.createImageData(360,360);for(let i=0;i<360*360;i++){const v=rnd(i*1.37+k*9999)*255;d.data.set([v,v,v,255],i*4)}y.putImageData(d,0,0);return y.canvas})}
 c.drawImage(_vig,0,0);
 c.save();c.globalCompositeOperation='overlay';c.globalAlpha=.10;const g=_grain[Math.floor(t*15)%6];for(let x=0;x<W;x+=540)for(let y=0;y<H;y+=540)c.drawImage(g,x,y,540,540);c.restore();
}
// LEGENDA: 2–3 palavras, laranja nas palavras-chave
function legenda(c,t,caps,chaves){const k=caps.find(q=>t>=q.a&&t<q.b);if(!k)return;
 c.save();c.textBaseline='middle';let size=84;const ws=k.w.map(s=>s.toUpperCase());
 const med=()=>{c.font=`800 ${size}px Mont`;return ws.reduce((s,w)=>s+c.measureText(w).width,0)+(ws.length-1)*size*.3};
 let tw=med();while(tw>940){size-=4;tw=med()}
 const s=1+.08*(1-ease((t-k.a)/.12));c.translate(W/2,1250);c.scale(s,s);let x=-tw/2;
 ws.forEach(w=>{c.lineWidth=18;c.strokeStyle='#000';c.lineJoin='round';c.strokeText(w,x,0);c.fillStyle=chaves.includes(w.replace(/[^A-Z']/g,''))?'#ff9a1f':'#fff';c.fillText(w,x,0);x+=c.measureText(w).width+size*.3});c.restore()}
function texto(c,s,y,size,col='#fff',a=1,peso=800){c.save();c.globalAlpha=a;c.font=`${peso} ${size}px Mont`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=size*.18;c.strokeStyle='#000';c.strokeText(s,W/2,y);c.fillStyle=col;c.fillText(s,W/2,y);c.restore()}
// MONTAGEM: planos com dissolve (fade) ou corte seco (fade 0)
let _bufB;
function montar(ctx,t,planos){
 let i=0;while(i+1<planos.length&&t>=planos[i+1].t0)i++;
 const desenha=(c,p)=>{c.save();c.clearRect(0,0,W,H);L=LUZES[p.luz];p.draw(c,t,t-p.t0,prog(t,p.t0,p.t1+.8),clamp((t-p.t0)/(p.t1+.8-p.t0)));acabamento(c,t);c.restore()};
 const p=planos[i],f=p.fade??.7,k=f?(t-p.t0)/f:1;
 if(i&&k<1){desenha(ctx,planos[i-1]);if(!_bufB){_bufB=document.createElement('canvas');_bufB.width=W;_bufB.height=H}desenha(_bufB.getContext('2d'),p);ctx.save();ctx.globalAlpha=ease(k);ctx.drawImage(_bufB,0,0);ctx.restore()}
 else desenha(ctx,p);
}
