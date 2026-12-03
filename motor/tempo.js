// tempo de cada palavra: frase presa às pausas reais do áudio; dentro dela, peso por sílabas
function preparar(D){
 const T=a=>a+D.inicio+D.pausas.reduce((s,p)=>s+(a>=p[0]?p[1]:0),0);
 const sil=w=>Math.max(1,(w.toLowerCase().replace(/e\b/,'').match(/[aeiouy]+/g)||[]).length)+.35;
 const words=[],caps=[];
 for(const[a,b,s]of D.frases){const ws=s.split(' '),tot=ws.reduce((x,w)=>x+sil(w),0);let t=a;const fr=ws.map(w=>{const d=(b-a)*sil(w)/tot,o={w,a:T(t),b:T(t)+d,src:t,fala:null};t+=d;return o});words.push(...fr);
  const n=Math.ceil(fr.length/3);let i=0;for(let g=0;g<n;g++){const len=Math.ceil((fr.length-i)/(n-g)),q=fr.slice(i,i+len);i+=len;caps.push({a:q[0].a,b:q[q.length-1].b+.25,w:q.map(o=>o.w)})}}
 for(let i=0;i<caps.length-1;i++)caps[i].b=Math.min(caps[i].b,caps[i+1].a);
 return{T,words,caps,dur:T(D.fimAudio)+D.fim};
}
// abertura da boca só nas falas do personagem (intervalo em tempo de áudio)
function boca(t,words,a0,a1){const w=words.find(w=>w.src>=a0&&w.src<a1&&t>=w.a&&t<w.b);if(!w)return 0;const k=(t-w.a)/(w.b-w.a),n=Math.max(1,Math.round((w.b-w.a)/.2));return Math.abs(Math.sin(k*Math.PI*n))*.9+.05}
