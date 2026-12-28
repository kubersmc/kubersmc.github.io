---
title: Conferir os mods
description: Ache o que falta, está desatualizado ou em conflito antes de o jogo abrir.
---

O kubers confere os mods toda vez que você joga. Também dá para conferir qualquer pasta sem abrir o
jogo:

```sh
kubers check ~/caminho/da/instancia --lang pt
```

```text
O jogo não vai abrir por causa de 1 problema:

✗ Falta instalar o mod "cyclopscore"
  • CommonCapabilities precisa de: 1.31.10 ou mais nova
  • IntegratedDynamics precisa de: 1.32.0 ou mais nova
  • IntegratedDynamics-Compat precisa de: 1.31.0 ou mais nova
  → Baixe "cyclopscore", versão: 1.32.0 ou mais nova
    https://modrinth.com/mods?q=cyclopscore
```

## Como ler

- **✗** é uma causa. Ela aparece uma vez só, não importa quantos mods derrube.
- **•** diz quem é afetado, e o que cada um pede.
- **→** é o que fazer. A versão indicada serve para todos eles.

Todas as causas vêm de uma vez, então você não conserta uma só para descobrir a próxima. Os mods que
param só por causa de outro são contados, não listados como erros.

*Avisos* não impedem o jogo de abrir. Um exemplo é um mod repetido.

## O que ele encontra

- Mods que não estão instalados, velhos demais ou novos demais para outros.
- Mods para outra versão do Minecraft ou do loader.
- Mods que não funcionam juntos, segundo os autores.
- Mods de outro loader, e arquivos corrompidos.

Ele se baseia no que os mods dizem de si mesmos. Um mod pode usar outro sem declarar, então uma
checagem limpa ainda pode acabar em crash. Para esses casos existem as [explicações](../crashes/).

## Pastas sem launcher

Instâncias do CurseForge, do Prism Launcher e do PolyMC são reconhecidas. Para qualquer outra pasta,
diga de que jogo ela é:

```sh
kubers check ./mods --minecraft 1.21.1 --loader neoforge@21.1.224
```

Para os mods de um servidor, acrescente `--server`. Mais nos [comandos](../../reference/commands/#check).
