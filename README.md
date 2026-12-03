# YOU WERE THERE: série 2D por código sobre Jesus

Curtas verticais (9:16, ~90 s) desenhados 100% em código (HTML canvas + Playwright + ffmpeg), sem gerador de vídeo nem imagem de IA. Falas em inglês, conversa e roteiro em português, base nos Evangelhos com aviso de dramatização.

**Biblioteca visual ao vivo (GitHub Pages):** abra `index.html` (veja o link no topo do repositório). Ela renderiza personagens, poses, expressões, cenários e luzes com o próprio motor.

## Estado dos episódios
| Ep. | Título | Base | Estado |
|---|---|---|---|
| 1 | The Night He Disappeared | Mateus 2:1–16 | pronto (`episodios/ep01`) |
| 2 | Three Days Missing | Lucas 2:41–50 | roteiro aprovado, voz recebida, dados e sons prontos; falta `ep02.js` e render (`docs/EP02_ROTEIRO.md`) |
| 3 | The Voice in the Desert | Mateus 4:1–11 | ideia |
| 4 | He Was Sleeping | Marcos 4:35–41 | ideia |

## Estrutura
```
motor/          render, câmera, luz, acabamento, legenda, som, capa (não mexer)
personagens/    boneco em peças + fichas e poses
biblioteca/     cenários, objetos, luzes, multidão, Templo, deserto
episodios/epNN/ dados.json, epNN.js, sons.py, narracao.mp3
docs/           bíblia da série, roteiros, manual de produção
saida/          vídeos e capas gerados (fora do git)
index.html      página da biblioteca (GitHub Pages)
fazer.sh        ./fazer.sh epNN gera som + vídeo
CLAUDE.md       manual de animação e regras aprendidas
```
Requisitos: Python 3 com playwright (Chromium), numpy, scipy, Pillow; ffmpeg.

## Como fazer um episódio gastando pouco
**Leia só este arquivo + CLAUDE.md + episodios/ep01/ (modelo). Não releia o motor inteiro.**
Padrão: falas em inglês, conversa/roteiro em português, 9:16, 80–90 s, base nos Evangelhos com aviso de dramatização no fim.
Fluxo: roteiro (aprovação) → mp3 único → dados.json + epNN.js + sons.py → folha → correções → `./fazer.sh epNN` → `python3 motor/capa.py epNN`.
Voz do ep.1: ElevenLabs "Spuds Oxley - Grandpa", eleven v4 (67 s para 149 palavras; para ~90 s com pausas, escrever ~175 palavras).

## Arquivos
- motor/ (não mexer): core.js, tempo.js, render.py, som.py, capa.py, shot.py, index.html
- personagens/personagem.js: FICHAS (jose, maria, soldado, herodes, viajante), POSES (empe, andando, pedindo, colo, puxando, lanca, punho)
- biblioteca/cenarios.js: ceu, lua, colinas, chao, casa, pedras, portao, tocha, lamparina, jumento, camelo, pegadas, nevoa, frente(parede|folhas|coluna|jarro), maoGuarda
- Funções no ep01.js que valem copiar: ruaFundo, vistaPortao, lanca

## API
- personagem(c,nome,x,y,escala,pose,rosto,t,{extra,atras}) — (x,y) = centro da cabeça; pés em y+900*escala. Close: escala 1.7–2.3; médio: 1.2–1.35.
- rosto: {medo,desconf,bravo,boca,olhar,olhoY,yaw}; poseLerp(a,b,k); boca(t,words,a0,a1) só nas falas do personagem.
- bebe(c,t,x,y,mexe,maozinha); com pose colo: x=0,y=375.
- LUZES: madrugada, tocha, lamparina, sepia, palacio. cam(c,C,paralaxe,fn); camLerp([x,y,z],[x,y,z],k); raios(c,t,x,y,angulo,comprimento,'r,g,b',alfa)
- Plano: {a:segundo DO ÁUDIO, luz, fade (0 = corte seco), draw(c,t,u,k,l)}; u = segundos no plano, l = 0..1; T(a) converte áudio→vídeo.
- Rosto/assunto entre y 330–1100; legenda em 1250.

## Sincronia (dados.json)
1. `ffmpeg -i narracao.mp3 -af silencedetect=noise=-35dB:d=0.12 -f null -`
2. frases = [início,fim,"texto"] presas a essas pausas. pausas = [instante dentro de um silêncio, segundos extras]. Definir "fimAudio" com a duração do mp3.
3. chaves = palavras em laranja.
Os tempos por palavra são estimados (sílabas dentro de cada frase), não vêm de transcrição.

## Sons (sons.py)
fogo, vento, passo, casco, sinos, porta, sopro, pano, madeira, metal, grave, brilho. `silencios` antes de cada revelação; `depois()` toca dentro/após o silêncio; grave só no impacto.

## Continuidade: Parte 2
O vigia fica calado e deixa a tocha cair, escondendo o começo das pegadas (dramatização, ~10 s). Depois: "Years later, at twelve years old, that child vanished again." (Lucas 2:41–50). Jesus aos 12 precisa de ficha nova (menino).
