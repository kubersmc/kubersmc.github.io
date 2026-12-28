---
title: Comandos
description: Todos os comandos do kubers e as opções deles.
---

```sh
kubers [COMANDO]
```

Sem um comando, o kubers abre o launcher dele. `kubers help <comando>` mostra a ajuda, em inglês.

## check

Confere se os mods de uma instância podem rodar juntos. [Como ler](../../playing/checking/).

```sh
kubers check [OPÇÕES] [CAMINHO]
```

O caminho é a pasta da instância ou a pasta de mods dela. Sem ele, vale a pasta atual.

| Opção | |
| --- | --- |
| `--minecraft <VERSÃO>` | A versão do Minecraft, quando não dá para descobrir. |
| `--loader <LOADER>` | O loader e a versão dele, como `neoforge@21.1.224`. |
| `--server` | Confere para um servidor dedicado em vez do jogo. |
| `--lang <en\|pt>` | O idioma do relatório. Sem ela, o do sistema. |

O código de saída é 0 quando os mods podem rodar, e 1 quando não podem ou a checagem falhou.

## run

Roda o jogo e explica o que houve se ele crashar. Feito para ser o
[comando de wrapper](../../start/other-launchers/#qualquer-outro-launcher) de um launcher.

```sh
kubers run [OPÇÕES] -- <COMANDO>...
```

| Opção | |
| --- | --- |
| `--no-boost` | Deixa o carregamento do jogo como é, [sem as acelerações](../../playing/loading/). |
| `--lang <en\|pt>` | O idioma do relatório. |

O jogo vê o mesmo que veria sem o kubers, e o código de saída dele é repassado.

## explain

Explica um crash que [já aconteceu](../../playing/crashes/#explicar-um-crash-antigo).

```sh
kubers explain [--lang <en|pt>] [CAMINHO]
```

O caminho é o relatório do crash, ou a pasta da instância para o último dela. Os arquivos `hs_err_pid`
do próprio Java também servem.

## setup

Abre a janela que liga o kubers em [outros launchers](../../start/other-launchers/).

## new

Começa um mod do kubers em uma pasta nova, cujo nome vira o id do mod.

```sh
kubers new [--from <MOD>] <CAMINHO>
```

| `--from` | |
| --- | --- |
| `lamp` | Um bloco com duas aparências, e um item que funciona de longe. É o padrão. |
| `machine` | Máquinas com espaços, energia e tela, para os canos de todos os mods. |
| `gear` | Um minério para achar, com ferramentas e armaduras que fazem mais. |
| `creature` | Um monstro que chama ajuda, e animais, um deles com corpo próprio. |
| `press` | Uma máquina com tanques, e um fluido que os jogadores podem derramar. |
| `rules` | Mudanças no próprio Minecraft: itens, criaturas, regras e métodos. |
| `wand` | Um item que minera veios inteiros, e comida que cura. |
| `lucky` | Um bloco cheio de surpresas, e monstros que soltam algo novo. |
| `homes` | Comandos para um servidor: `/sethome` e `/home`. |
| `shop` | Uma tela com botões que trocam esmeraldas por coisas. |

## build

Compila um mod a partir da pasta dele em um arquivo `.krs`.

```sh
kubers build [CAMINHO]
```

## dev

Compila o mod de novo sempre que ele muda, e o jogo aberto passa a usar a versão nova.

```sh
kubers dev --game <INSTÂNCIA> [CAMINHO]
```

`--game` é a pasta da instância em que testar. Veja
[o primeiro mod](../../making-mods/your-first-mod/).
