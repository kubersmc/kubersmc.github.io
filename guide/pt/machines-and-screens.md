---
title: Máquinas e telas
source: 460de6475efa
---

Campos com um atributo são partes do bloco. Com slots ele guarda itens, e com `Energy`, energia. Canos, funis e
cabos de todos os mods funcionam com os dois, e nada se perde quando o bloco é quebrado.

{{code}}

Todos os `at` são pixels a partir do canto da tela. Os jogadores veem a tela quando usam o bloco, a não ser que
`used` faça outra coisa.

| Nos parênteses | Jogadores | Canos e funis |
| --- | --- | --- |
| nada | Colocam e tiram | Colocam e tiram |
| `input` | Colocam e tiram | Colocam |
| `output` | Tiram | Tiram |
| `private` | Colocam e tiram | Nada |

| Parte | O que sabe fazer |
| --- | --- |
| `Slot` | `has`, `count`, `first`, `contents`, `add`, `take` |
| `Tank` | `amount`, `content`, `add`, `take` |
| `Energy` | `amount`, `add`, `take` |
| `Bar` | `set(done, of)`. Enche (`fills`) como uma seta (`Arrow`), para a direita (`Right`) ou para cima (`Up`). |
| `Label` | `set(text)` |
| `Button` | É comparado com o de `pressed`. Dá para desenhar um `item` nele. |
| `Look` | `show`, `hide`, `show_if`, `is_shown` |

`add` e `take` fazem tudo ou nada, e nesse caso devolvem um `Err`. Só a energia entra até onde couber, e `add` diz
quanto foi. A energia usa a unidade que os mods de NeoForge têm em comum. Com `gives = 200`, o bloco dá até isso
para cada bloco ao redor em um tick, como fazem os geradores.

Os itens do jogador ficam embaixo, e a tela cresce com o que há nela.
`screen(width = 200, height = 180, inventory = false)` entre as configurações do bloco muda isso. Para desenhar
tudo você mesmo, traga uma imagem: `assets/<id>/textures/gui/mill.png`, de 256 por 256 pixels, com a tela no canto
dela.

Uma tela que **não pertence a nenhum bloco** é uma struct própria, com textos e botões:

{{code}}
