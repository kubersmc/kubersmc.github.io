---
title: Contribuir
description: Relate problemas, conte quais mods funcionam ou escreva código.
---

## Relatar um mod que não funciona

Abra uma [issue](https://github.com/kubersmc/project-kubers/issues) com:

- a versão do Minecraft e a do mod;
- o que o kubers disse;
- o `logs/latest.log` ou o relatório do crash, da pasta do jogo.

Ajuda saber se o mod funciona no loader dele, sem o kubers.

## Sem GitHub

No [Discord](https://discord.gg/HFmm7XczdH), em português e inglês, dá para pedir ajuda, mostrar um crash
que o kubers explicou mal ou contar quais mods funcionam.

## Escrever código

O kubers é escrito em Rust, com partes em Java para o que roda dentro do jogo. O
[AGENTS.md](https://github.com/kubersmc/project-kubers/blob/main/AGENTS.md) tem as regras do projeto, em
inglês: como ele é dividido, o que se sabe sobre os loaders e o que precisa passar antes de um commit.

```sh
cargo fmt --all --check
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace
```

## Melhorar este site

Ele tem [um repositório próprio](https://github.com/kubersmc/kubersmc.github.io). As páginas de *Criar mods*
vêm do [guia](https://github.com/kubersmc/project-kubers/blob/main/docs/making-mods.md) no repositório do
kubers, onde os testes rodam o código dele.

## Licença

O kubers é software livre sob a
[GNU Lesser General Public License](https://github.com/kubersmc/project-kubers/blob/main/LICENSE), versão 2.1
ou, se preferir, qualquer versão posterior. Não é feito por, nem afiliado a, Mojang, Microsoft, NeoForged ou
FabricMC.
