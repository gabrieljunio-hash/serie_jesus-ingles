# YOU WERE THERE (nome provisório)
Série 2D por código sobre Jesus · 9:16 · cerca de 90 s · falas em inglês

## 1. Fórmula de cada episódio
| Tempo | Parte | Função |
|---|---|---|
| 0–5 s | Gancho | Perigo ou pergunta já na 1ª frase |
| 5–25 s | Você está lá | O público vive a cena como uma testemunha |
| 25–55 s | Pressão | Algo piora, com uma pista visual |
| 55–75 s | Virada | Silêncio e revelação |
| 75–90 s | Fecho | Resolve a cena, abre a próxima e convida a seguir |

- Narração em segunda pessoa e frases curtas.
- Os fatos centrais vêm dos Evangelhos. A testemunha e os diálogos criados são dramatização, com o aviso na tela: "Inspired by the Gospels. Some characters and dialogue are dramatized."
- A câmera em primeira pessoa mostra só as mãos da testemunha, então não é preciso um protagonista novo a cada episódio.

## 2. Reaproveitamento (a construir após a aprovação)
    motor/        render, câmera, luz, acabamento, legenda, som, exportação
    personagens/  um boneco base + arquivos de roupa e rosto (Jesus fixo em cada idade)
    biblioteca/   cenários, objetos, poses, expressões
    episodios/    ep01.json + narração
- Cada episódio é um arquivo de dados: cena, tempo, cenário, personagens, pose, câmera, luz e som. O motor não é reescrito.
- Cenários em camadas (fundo, meio, frente): rua, porta da cidade, casa, templo, deserto, mar, monte.
- Presets de luz: madrugada, lamparina, tocha, dia, sépia.
- Personagens novos mudam roupa, cabelo, barba e cores sobre o mesmo boneco.
- Por episódio: roteiro aprovado, mp3, JSON, folha de conferência, vídeo e capa. Só se cria o que faltar na biblioteca.

## 3. Primeiros episódios
| Ep. | Título | Base | Pergunta que prende |
|---|---|---|---|
| 1 | The Night He Disappeared | Mateus 2:1–16 | Você vai entregar a família? |
| 2 | Three Days Missing | Lucas 2:41–50 | Onde está o menino de 12 anos? |
| 3 | The Voice in the Desert | Mateus 4:1–11 | O que ele ouviu após 40 dias sem comer? |
| 4 | He Was Sleeping | Marcos 4:35–41 | Como ele dorme numa tempestade dessas? |

## 4. Episódio 1: The Night He Disappeared
**Testemunha (inventada):** o vigia noturno do portão de Belém.

### Roteiro e cenas
| Bloco / tempo | Fala em inglês | O que significa | Tela e câmera | Luz e som |
|---|---|---|---|---|
| 1 · 0–9 s | A king wants a child dead. And you are the last person who will see that child tonight. | Um rei quer uma criança morta, e você é a última pessoa que vai vê-la nesta noite. | Tochas ao longe; a câmera recua até as suas mãos no portão | Azul frio; vento, tocha |
| 2 · 9–22 s | You guard the gate of Bethlehem. Days ago, strangers came from the East. They followed a star, looking for a newborn king. | Você guarda o portão. Dias atrás, estrangeiros do Oriente seguiram uma estrela em busca de um rei recém-nascido. | Dissolve para a lembrança: três viajantes e camelos em silhueta; sobe até a estrela | Sépia; passos, sinos baixos |
| 3 · 22–33 s | But Judea already had a king. His name was Herod. And Herod did not share. | Mas a Judeia já tinha um rei: Herodes. E ele não dividia o poder. | A estrela vira a chama do palácio; zoom na sombra e na mão com anel | Vermelho escuro; fogo, anel no trono |
| 4 · 33–46 s | Tonight, long after dark, a door opens. A man leads a donkey. Behind him, a young mother holds something close. | Nesta noite, uma porta se abre. Um homem puxa um jumento, e atrás vem uma jovem mãe segurando algo junto ao peito. | Rua vazia; porta; José, o jumento e Maria se aproximam | Luar e lamparina; porta, cascos |
| 5 · 46–61 s | The man whispers, "Please. Open the gate." He says he had a dream. A warning. Then the blanket moves, and a tiny hand reaches out. | O homem pede para abrir o portão. Fala de um sonho, um aviso. A manta se mexe e surge uma mãozinha. | Rosto de José; desce até a manta; close na mão | Quente; respiração. Silêncio de 1 s antes da mão |
| 6 · 61–70 s | You lift the bar. They disappear down the road to Egypt. | Você levanta a tranca. Eles somem na estrada para o Egito. | Mãos erguem a tranca; a família diminui na névoa | Azul; madeira, cascos sumindo |
| 7 · 70–81 s | Then, behind you, metal. Herod's soldiers. One steps so close you can feel his breath. "Did anyone leave tonight?" | Atrás de você, metal: soldados de Herodes. Um chega muito perto e pergunta se alguém saiu. | Silêncio; **corte seco** para o rosto do soldado | 1 s de silêncio, metal, um grave no impacto |
| 8 · 81–90 s | Behind him, fresh tracks point south. He's about to turn around. What do you say? Follow for Part Two. | Atrás dele, pegadas frescas apontam para o sul. Ele vai se virar. O que você diz? Siga para a Parte 2. | O soldado está de frente para você, de costas para o portão aberto; atrás dele, as pegadas. A cabeça começa a virar e a imagem congela | Tocha; música para, uma respiração |


### Final e Parte 2
O episódio 2 abre com a resposta do vigia em 10 segundos: ele fica calado e deixa a tocha cair sobre a terra, escondendo o começo do rastro (dramatização). Depois há um salto de tempo: "Years later, at twelve years old, that child vanished again." Assim o gancho é respondido e começa a história do templo.

Legenda fixada sugerida: "You're at the gate. What do you say? 👇"

## 5. Texto para gerar a voz (inglês)
Sugestão: narrador grave, calmo e próximo, com um mp3 por bloco. Assim dá para refazer um trecho sem regravar tudo. As duas falas entre aspas podem ficar com o narrador ou ganhar vozes separadas.

**01**
A king wants a child dead. And you are the last person who will see that child tonight.

**02**
You guard the gate of Bethlehem. Days ago, strangers came from the East. They followed a star, looking for a newborn king.

**03**
But Judea already had a king. His name was Herod. And Herod did not share.

**04**
Tonight, long after dark, a door opens. A man leads a donkey. Behind him, a young mother holds something close.

**05**
The man whispers, "Please. Open the gate." He says he had a dream. A warning. Then the blanket moves, and a tiny hand reaches out.

**06**
You lift the bar. They disappear down the road to Egypt.

**07**
Then, behind you, metal. Herod's soldiers. One steps so close you can feel his breath. "Did anyone leave tonight?"

**08**
Behind him, fresh tracks point south. He's about to turn around. What do you say? Follow for Part Two.

## 6. Notas de fidelidade
- **De Mateus 2:** os magos, a estrela, Herodes, o sonho de José, a fuga de noite para o Egito e a ordem de matar os meninos de até dois anos. A violência não é mostrada.
- **Dramatização:** vigia, portão, jumento, mãozinha, conversa, soldados no portão, pegadas e a ordem exata dos encontros.
- O texto não diz que os magos eram três nem que usavam camelos. Os três da cena seguem a tradição visual.
- "A king wants a child dead" resume a intenção de Herodes em Mateus 2:13.
