---
title: Entender crashes
description: O que o kubers diz quando o jogo fecha, e como explicar um crash antigo.
---

O kubers abre o jogo e continua vivo depois dele. Quando o jogo crasha, ele lê o relatório, acha o
mod que causou e diz o que fazer.

```text
O jogo fechou por causa de um erro:

✗ 2 mods foram feitos para outra versão de NeoForge
  • Naturalist
  • TerraBlender
  → Procure uma versão desses mods feita para o seu NeoForge, ou remova-os

✗ Falta instalar o mod "Cloth Config API"
  Faz falta para: More Culling
  → Baixe "Cloth Config API", versão: a que serve para o seu Minecraft e loader
    https://modrinth.com/mods?q=Cloth+Config+API
```

No launcher do kubers, isso aparece na instância. Em outro launcher, fica no fim da janela de log da
instância.

## Explicar um crash antigo

Funciona com qualquer launcher, mesmo que o jogo não tenha rodado pelo kubers:

```sh
kubers explain ~/caminho/da/instancia    # o último crash dela
kubers explain ./crash-reports/crash.txt
```

Deixe o relatório na instância dele. O kubers olha os mods que estão ao lado para achar o culpado.

## O que ele sabe dizer

| O kubers diz | O que está por trás |
| --- | --- |
| Falta instalar um mod | Um mod usou outro que não está lá, mesmo sem ter declarado. |
| Mods foram feitos para outra versão | Eles procuram algo que o loader não tem mais. |
| O principal suspeito | O mod cujo código falhou, ou que usou mal uma biblioteca. |
| Um mod não conseguiu modificar o jogo | Ele é de outra versão, ou dois mods mudam o mesmo lugar. |
| Um bloco, criatura ou item quebrou o jogo | Algo no mundo. Ele diz o que é e de qual mod. |
| O jogo ficou sem memória | Dê mais memória nas configurações. |
| O driver de vídeo falhou | Atualize. Se continuar, tente sem shaders. |
| Faltam arquivos do próprio jogo | Nenhum mod tem culpa. O launcher precisa baixá-los. |

Quando não dá para saber qual mod foi, o kubers diz isso em vez de chutar.

## Idioma

Os relatórios vêm em português ou inglês, pelo idioma do sistema. `--lang pt` e `--lang en` escolhem
um deles.
