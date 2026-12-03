window.folhaPoses=function(){const c=document.getElementById('c').getContext('2d');L=LUZES.lamparina;ceu(c,'#1c2340','#4a3d55');
 const t=1;c.save();
 personagem(c,'jose',285,300,.62,POSES.pedindo,{medo:.7,boca:.5},t);
 personagem(c,'maria',790,300,.62,POSES.colo,{olhar:-.5,medo:.2},t,{extra:c=>bebe(c,t,5,350,1,1)});
 personagem(c,'soldado',540,1200,.68,POSES.lanca,{bravo:1,desconf:.6},t);
 acabamento(c,t);texto(c,'JOSÉ (pedindo)  ·  MARIA (colo)',960,38);texto(c,'SOLDADO (ameaça)',1875,38);c.restore()}
