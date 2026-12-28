---
title: Quando algo dá errado
source: 31a4baa280eb
---

As mensagens ao compilar são em inglês:

| O que você vê | O que fazer |
| --- | --- |
| *the mod does not compile* | O que o Rust diz está logo acima. Se ele não achar `core` ou `std`, rode `rustup target add wasm32-unknown-unknown`. |
| *it has no function with* `#[kubers_mod::main]` | Uma função precisa ter isso, em `src/lib.rs`. |
| *its start function panicked* | A linha é indicada. *It asks for something of the game* quer dizer que a função faz mais do que dizer o que existe. |
| *the start function does not add* `bun` | Algo cita esse item, como uma receita, mas falta `game.item::<Bun>()`. |
| *it has no* `assets/…/gift.png` | A imagem precisa estar onde a mensagem diz, com o nome da struct. |
| *has no mods folder* | Abra a instância uma vez pelo launcher, que cria a pasta. |
| *close the game and open it again* | O que mudou é algo que o jogo só aceita enquanto abre. |
| *had an error and starts over* | O mod teve um panic, na linha que a mensagem indica. Ele continua com o que foi guardado por último. |
| *got stuck and was stopped* | Uma chamada levou mais de cinco segundos. Procure um laço que nunca termina. |
| Nada acontece | Veja se o `start` adiciona a coisa, e se a função é a certa. |

`kubers_mod::log("...")` escreve no `logs/latest.log` da pasta do jogo. Os erros de todos os mods também estão lá,
com mais detalhes do que o chat conta.
