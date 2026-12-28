---
title: Mudar o próprio Minecraft
source: 3538feaa3bbd
---

Um mod pode mudar o que já existe sem ele, do jogo ou de outros mods. Há quatro jeitos, do mais simples ao mais
complexo.

**Coisas** mudam pelo que você diz delas. O que não é dito continua igual:

{{code}}

**Arquivos** do jogo são trocados pelos do mod no mesmo lugar: imagens e textos em `assets/minecraft`, receitas,
itens soltos e geração de mundo em `data/minecraft`.

**Regras** mudam com os [eventos](#events-of-the-whole-game) que podem ser cancelados.

**Ganchos** (*hooks*) servem para todo o resto. Eles ficam em um método do jogo, ou de um mod escrito em Java, e a
função decide o que acontece em cada chamada:

{{code}}

- `call.give(...)` é o que o método devolve. No começo dele, faz com que ele não execute mais nada.
  `call.cancel()` é para métodos que não devolvem nada.
- `call.takes` pode ser mudado no começo de um método, e `call.this` é a quem o método pertence.
- Números, textos, lugares, blocos, itens, jogadores e criaturas podem ser lidos e mudados. Qualquer outra coisa é
  um `Value::Other`, que só pode ser passado adiante.

Algumas coisas para saber sobre ganchos:

- Eles são para o lado do servidor, onde ficam as regras do jogo. O que os jogadores veem é desenhado em outra
  thread, e ali nenhum mod é consultado.
- Eles não são consultados sobre o que um mod faz ele mesmo.
- Cada chamada leva um pouco de tempo. Evite métodos que o jogo chama muitas vezes em cada tick.
- Os métodos do jogo podem mudar a cada versão. Um gancho que perdeu o lugar não faz nada, e os jogadores são
  avisados quando entram em um mundo.
- Mudanças e ganchos novos valem quando o jogo é aberto de novo.
