---
title: Criaturas
source: 43e0ca92aa75
---

{{code}}

| `MobEvents` | Quando |
| --- | --- |
| `used` | Um jogador a usou, com algo na mão ou não. |
| `hurt` | Ela foi ferida, e continua viva. |
| `died` | Ela morreu. |
| `think` | Uma vez por segundo, para cada uma. |

Cada uma precisa de uma imagem, `assets/<id>/textures/entity/imp.png`, organizada como a da criatura do jogo. Para
o corpo de jogador, serve qualquer skin de 64 por 64 pixels. Um animal com `damage` revida.

Cada uma vem com um item que a invoca, `Imp::EGG`. Ele parece com os do jogo, a não ser que exista
`assets/<id>/textures/item/imp_spawn_egg.png`. Uma `recipe` para a criatura faz esse item.

Sozinho, o jogo traz monstros onde está escuro, e animais na grama. O `often` conta em relação aos outros dali: os
zumbis têm 95, as vacas 8.

### Um corpo próprio

Faça no [Blockbench](https://www.blockbench.net), como *Bedrock Entity* com *Box UV*, e use `body = Own`:

{{code}}

Exporte para `assets/<id>/bodies/snail.geo.json`, e as animações para `…/snail.animation.json`. A criatura mostra
`idle` quando está parada, `walk` quando anda e `attack` a cada golpe, se houver essas animações. Todas as outras
são do mod: `mob.play("hide")`. Os valores nas animações têm que ser números, não Molang.
