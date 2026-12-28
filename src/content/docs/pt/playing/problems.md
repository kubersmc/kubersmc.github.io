---
title: Problemas comuns
description: O que fazer quando algo no kubers não sai como esperado.
---

## O CurseForge não está disponível

A cópia do kubers não tem chave do CurseForge, como toda cópia que você mesmo compila. Use o Modrinth,
ou [coloque uma chave sua](../../start/install/#curseforge-na-sua-própria-cópia).

## O jogo não foi aberto

> O jogo não foi aberto: não deu para preparar os mods

O kubers precisava carregar os mods e não conseguiu, então deixou o jogo fechado. Sem eles, o jogo
apagaria dos seus mundos tudo o que é dos mods. O motivo está na mensagem, e muitas vezes é a
internet: na primeira vez, há coisas para baixar.

## Meus mods não carregam

- A versão do Minecraft [aceita esse tipo de mod](../compatibility/)?
- Em outro launcher, o kubers está ligado nessa instância? Veja
  [outros launchers](../../start/other-launchers/).
- A instância tem um loader instalado? Então só carregam os mods desse loader. Para misturar, ela
  precisa estar sem loader.

## Meu inventário sumiu

Em contas offline, o inventário pertence ao nome da conta. Volte para o nome que você tinha, com as
mesmas letras maiúsculas.

## A instância não aparece no kubers setup

Ele funciona com Prism Launcher, PolyMC e MultiMC. Se o launcher está em uma pasta própria, escreva o
caminho na janela: é a pasta que tem `prismlauncher.cfg`, `polymc.cfg` ou `multimc.cfg`.

## O jogo fechou e não sei por quê

```sh
kubers explain ~/caminho/da/instancia
```

Se a explicação não ajudar, leve ela ao [Discord](https://discord.gg/HFmm7XczdH) com o relatório do
crash. Um crash que o kubers explica mal é um bug do kubers.
