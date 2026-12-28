---
title: O que funciona
description: As versões do Minecraft e os tipos de mod que o kubers aceita.
---

## Por versão do Minecraft

| | Minecraft |
| --- | --- |
| Mods de Fabric, sem o Fabric Loader | 26.1 ou mais nova |
| Mods de NeoForge, sem instalar o NeoForge | 26.1.2, 26.2, 26.3 e 26.4.1 |
| Os dois no mesmo jogo | 26.1.2 |
| Mods feitos para o kubers (`.krs`) | 26.1.2 |
| Checagem e explicação de crashes, com NeoForge instalado | 1.20.5 ou mais nova |
| Checagem e explicação de crashes, com Fabric Loader instalado | qualquer uma |
| Carregamento mais rápido | 1.21.1 ou mais nova, com NeoForge |

Se não sabe qual escolher, use a **26.1.2**: tudo funciona nela.

## O que ainda não funciona

- **Servidores dedicados.** Os mods só carregam no jogo que o jogador abre. O
  `kubers check --server` já confere os mods de um servidor.
- **Mods de Forge e Quilt.** O kubers reconhece e avisa, mas não carrega.
- **Mods de Fabric para versões antes da 26.1.** Eles são escritos com nomes que o Minecraft não
  tem mais. Use com o Fabric Loader, e o kubers ainda confere os mods e explica crashes.
- **Windows e macOS** não foram testados.
- **Contas da Microsoft** no launcher ainda estão por vir. Em
  [outro launcher](../../start/other-launchers/), as contas dele funcionam como sempre.
