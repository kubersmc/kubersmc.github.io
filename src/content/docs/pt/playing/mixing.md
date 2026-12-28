---
title: Misturar Fabric e NeoForge
description: Rode mods dos dois tipos no mesmo jogo e ligue as máquinas deles.
---

No Minecraft **26.1.2**, mods de Fabric e de NeoForge vão na mesma pasta de mods.

![Uma oficina no jogo, com máquinas de mods de Fabric e NeoForge ligadas umas às outras.](/images/workshop.jpg)

## O que você precisa

- Uma instância do Minecraft 26.1.2 **sem loader de mods**.
- O [Forgified Fabric API](https://modrinth.com/mod/forgified-fabric-api) no lugar do Fabric API. O
  original não roda ao lado de mods de NeoForge. No launcher do kubers isso acontece sozinho. Em
  outro launcher, troque o arquivo você mesmo.

Mods de NeoForge precisam do código do próprio NeoForge. Na primeira vez, o kubers baixa esse código
e junta com a sua cópia do jogo.

## O que passa entre eles

| | De Fabric para NeoForge | De NeoForge para Fabric |
| --- | --- | --- |
| Energia | ✓ | ✓ |
| Itens | ✓ | ✓ |
| Fluidos | ✓ | ✓ |

Uma unidade de energia do Fabric vale uma do NeoForge. Na imagem, uma célula de energia do Powah e
canos do Pipez, mods de NeoForge, alimentam um triturador do Tech Reborn e enchem uma gaveta do
Extended Drawers, mods de Fabric.

## Onde pode faltar algo

Alguns mods de Fabric mudam partes do jogo que o NeoForge também mudou. Quando uma mudança dessas não
encaixa mais, o kubers a deixa de fora e diz qual foi no log, `logs/latest.log`. Aí pode faltar um
detalhe daquele mod.

Se um mod não funcionar, [conte para nós](../../project/contributing/#relatar-um-mod-que-não-funciona):
é aqui que os relatos mais ajudam.
