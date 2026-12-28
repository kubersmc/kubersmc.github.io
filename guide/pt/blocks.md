---
title: Blocos
source: eca00cadbf19
---

{{code}}

Um campo sem atributo é o que cada bloco daquele tipo **lembra**. Pode ser de qualquer tipo que o serde escreve
e que tem um valor padrão: números, textos, `Option`, `Vec`, os seus próprios. Ele é guardado com o mundo e some
quando o bloco some.

| `BlockEvents` | Quando |
| --- | --- |
| `used` | Um jogador usou o bloco. |
| `placed` | Um jogador o colocou. |
| `broken` | Um jogador está quebrando o bloco. |
| `stepped` | Um jogador anda em cima dele. |
| `updated` | Algo ao lado mudou, como a redstone dele. |
| `tick` | A cada tantos `ticks`, ou uma vez depois de `place.wake_after(...)`. |
| `changed` | Jogadores ou canos colocaram ou tiraram algo dele. |
| `pressed` | Um jogador apertou um botão na tela dele. |

`used` devolve uma `Action`: `Done` quando o mod fez algo, `OpenScreen` para mostrar a tela do bloco, e `Pass` para
o jogo seguir como se nada tivesse sido feito. Todos os outros devolvem um `Result`, para que o `?` pare onde algo
falha. O que falha vai para o log do jogo. Com `.into()`, um `Result` vira uma `Action`.

`Oven::at(place)` devolve o forno que está em outro lugar, ou `None` quando não há nenhum:

{{code}}

Blocos de **outros formatos** são feitos de caixas, cada uma de um canto ao outro, em dezesseis avos de bloco:

{{code}}
