---
title: Como um mod é feito
source: 93a19386f13b
---

`use kubers_mod::prelude::*;` traz tudo o que a maioria dos mods precisa. Depois, há três coisas para escrever:

1. **O que existe**: uma struct com `#[block]`, `#[item]`, `#[mob]`, `#[fluid]`, `#[material]` ou `#[screen]`.
   Entre parênteses vai como ela é, e tudo ali é opcional.
2. **O que ela faz**: `impl BlockEvents`, `ItemEvents`, `MobEvents` ou `ScreenEvents` para essa struct, com as
   funções que interessam a você.
3. **O início**: a função com `#[kubers_mod::main]`, que adiciona tudo ao [`Registry`](#what-start-can-add) do
   jogo. O que ela não adiciona não está no jogo.

O `kubers build` chama a função de início uma vez e escreve no arquivo do mod o que ela adiciona. Então ela só
diz o que existe: ainda não há um mundo com que fazer algo.

O nome da struct é o id dela: `BigLamp` é `my_mod:big_lamp`, e as imagens dela são `big_lamp.png`. Para usar
outro, escreva `id = "..."`. O id do mod é o `name` do `Cargo.toml`.

Um **nome** é um texto, ou um para cada idioma: `name(en_us = "Oven", pt_br = "Forno")`. O mesmo vale para
`title`, `tooltip` e `says`.

As coisas **do próprio jogo** estão em `items`, `blocks`, `mobs`, `fluids`, `tags`, `sounds`, `effects`,
`particles` e `biomes`: `items::STICK`, `tags::PLANKS`, `biomes::IS_FOREST`. As de outros mods vão pelo nome
completo:

{{code}}

As coisas **do seu mod** vão pelas structs, em qualquer lugar onde caberia uma do jogo: `e.player.give(Bun, 1)`.
As que têm campos, e todas elas em uma `const` ou comparação, são `Oven::BLOCK`, `Bun::ITEM`, `Syrup::FLUID`,
`Syrup::BUCKET`, `Imp::MOB` ou `Imp::EGG`.

**Imagens** são arquivos PNG de 16 por 16 pixels, em `assets/<id>/textures`:

| Arquivo | Para |
| --- | --- |
| `block/oven.png` | Todos os lados de um bloco. É obrigatório. |
| `block/oven_front.png`, `_side`, `_top`, `_bottom` | Esses lados, se forem diferentes. |
| `block/oven_lit.png` | O bloco quando está com a aparência `lit`. |
| `block/oven_lit_front.png` e assim por diante | Um lado dele nesse caso. |
| `item/bun.png` | Um item. É obrigatório. |

Para o que não tem palavra aqui, escreva os arquivos do próprio jogo, em `assets/` e `data/`. Eles valem mais do
que os que o kubers cria.

### O que o `start` pode adicionar

| | |
| --- | --- |
| `game.block::<Oven>()`, `item`, `mob`, `fluid` | Uma das coisas do mod. `.recipe(...)` depois diz como ela é feita. |
| `game.screen::<Shop>()` | Uma tela que não pertence a nenhum bloco. |
| `game.recipe(item, recipe)` | Um jeito de fazer algo que já existe. |
| `game.remove_recipe("minecraft:tnt")` | Tira uma receita. |
| `game.command("home", go_home)` | Um [comando](#commands). |
| `game.on(no_fall_damage)` | Uma função para um [evento](#events-of-the-whole-game) em qualquer lugar do jogo. |
| `game.change(items::ENDER_PEARL).stack(64)` | [Muda](#changing-minecraft-itself) o que outros adicionaram. |
| `game.hook(class, method, function)` | Um [gancho](#changing-minecraft-itself) no código do próprio jogo. |
