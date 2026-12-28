---
title: Eventos do jogo inteiro
source: 4e3eeaf95690
---

Blocos, itens e criaturas do mod têm os próprios eventos. Para todo o resto existe `game.on`, com uma função que
recebe o evento:

{{code}}

| Evento | Quando | O que dá para fazer |
| --- | --- | --- |
| `Breaking` | Um jogador está prestes a quebrar um bloco, de qualquer mod. | `cancel()` |
| `Placing` | … a colocar um. | `cancel()` |
| `Using` | … a usar um, ou algo nele. | `cancel()` |
| `Spawning` | Uma criatura está prestes a surgir sozinha. Não vale para as que vêm com terreno novo. | `cancel()` |
| `Hurt` | Um jogador ou criatura está prestes a se ferir. | `cancel()`, ou mudar `half_hearts` |
| `Chat` | Um jogador diz algo. | `cancel()`, ou mudar `text` |
| `Joined` | Um jogador entrou no mundo. | |
| `Killed` | Um jogador matou uma criatura. | |
| `EverySecond` | Passou um segundo. | |

Pode haver várias funções para o mesmo evento. Elas são chamadas na ordem em que foram adicionadas.
