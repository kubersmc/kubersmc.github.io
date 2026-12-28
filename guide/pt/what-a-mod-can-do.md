---
title: O que um mod pode fazer
source: f7bb7a3c2675
---

Com um **lugar** (`Place`):

| | |
| --- | --- |
| `offset`, `toward`, `neighbors`, `distance` | Outros lugares, vistos a partir deste. |
| `block`, `set_block`, `break_block` | O que está ali. |
| `front` | Para onde o bloco do mod está virado. |
| `is_powered`, `light` | Redstone e luz. |
| `wake_after` | Faz o `tick` do bloco ser chamado mais tarde. |
| `drop_item` | Itens para pegar do chão. |
| `play_sound`, `particles`, `explode` | Efeitos. |
| `offer_item`, `request_item`, `offer_energy`, `offer_fluid`, `request_fluid` | Dá a qualquer bloco, ou tira dele, como faz um cano. |
| `mobs`, `summon` | As criaturas ao redor, e novas. |

Com um **jogador** (`Player`):

| | |
| --- | --- |
| `say`, `show`, `title` | No chat, acima da mão, ou grande. |
| `place`, `teleport` | Onde está. |
| `held`, `holds`, `count`, `give`, `take` | O que carrega. |
| `health`, `heal`, `hurt`, `effect`, `experience` | Como está. |
| `is_sneaking`, `is_creative`, `name` | O que faz, e quem é. |
| `wears`, `wear_held` | A armadura, e o desgaste da ferramenta na mão. |
| `open_block` | Mostra a ele a tela de um bloco. |

Com uma **criatura**, de qualquer mod ou do próprio jogo:

| | |
| --- | --- |
| `kind`, `place`, `health` | Qual é, onde e como está. |
| `heal`, `hurt`, `effect` | Como melhora ou piora. |
| `walk_to`, `teleport` | Para onde vai. |
| `attack`, `attack_mob`, `calm` | Quem ela ataca. |
| `play` | Mostra uma das animações dela. |
| `set_name`, `remove` | O nome dela, e como sumir com ela. |

Com o **mundo**, de `kubers_mod`: `announce`, `players`, `now`, `random`, `is_day`, `is_raining`, `dimension`, e
`log` para quem olha o log do jogo.

`command` roda qualquer comando do próprio jogo, para o que falta aqui:

{{code}}

O que pode falhar devolve um `Result`, cujo erro diz o motivo em palavras. Um mod só alcança o que está carregado,
e nunca faz o jogo carregar mais.
