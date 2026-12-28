---
title: Instalar o kubers
description: O que o kubers precisa, e como compilar e abrir.
---

Ainda não há nada para baixar, então por enquanto é preciso compilar o kubers. O
[Discord](https://discord.gg/HFmm7XczdH) vai avisar quando a primeira versão sair.

:::caution
O kubers é novo. Ele ainda tem arestas, então faça backup dos seus mundos.
:::

## O que você precisa

- **Linux.** Windows e macOS não foram testados. Neles, parar o jogo pelo launcher pode
  fechar o kubers e deixar o jogo aberto.
- **[Rust](https://rustup.rs)**.
- **Um JDK, 21 ou mais novo.** Partes do kubers são escritas em Java. Ele só serve para
  compilar: o Java em que o Minecraft roda, o próprio kubers baixa.
- **Git**, para pegar o código.

## Compilar

```sh
git clone https://github.com/kubersmc/project-kubers.git
cd project-kubers
cargo build --release
```

A primeira vez demora. O programa fica em `target/release/kubers`, um arquivo só, que você
pode colocar onde quiser.

## Abrir

Sem nenhum comando, como em um clique duplo, o kubers abre o launcher dele:

```sh
./target/release/kubers
```

Daqui, siga para [o primeiro jogo](../first-game/). Se prefere continuar no Prism Launcher,
no PolyMC ou no MultiMC, veja [outros launchers](../other-launchers/).

## CurseForge na sua própria cópia

Os mods do Modrinth funcionam direto. O CurseForge pede uma chave a cada programa, e ela não
fica no código. Sem ela, o launcher diz que o CurseForge não está disponível nesta cópia.

Se você tem uma chave [do CurseForge](https://console.curseforge.com), coloque em
`~/.config/kubers/curseforge.key`, e não mostre a ninguém.

## Pegar uma versão mais nova

```sh
git pull
cargo build --release
```

Suas instâncias continuam como estão, porque não ficam na pasta do código.
