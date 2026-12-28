---
title: Como funciona
description: O que o kubers faz entre o launcher e o jogo.
---

![Os mods de Fabric ficam sobre a camada Fabric, os de NeoForge sobre a camada NeoForge, e os do kubers não precisam de camada. Tudo fica sobre o kubers, que roda o Minecraft.](/images/layers.png)

## O programa

O kubers é um programa, escrito em Rust, que abre o jogo e continua vivo depois dele. Por isso ele
consegue conferir os mods antes, e ainda explicar o que houve depois de um crash. Visto de fora, o jogo
roda como rodaria sem o kubers: a mesma pasta, a mesma saída e o mesmo código de saída.

Se algo der errado no kubers, o jogo abre mesmo assim. Há uma exceção: quando é o kubers que carrega os
mods e ele não consegue, o jogo fica fechado, porque senão seus mundos perderiam o que é deles.

## A camada Fabric

Um loader escrito para o kubers. Ele se comporta como o Fabric Loader e oferece a mesma API aos mods.
Quando eles falham, os erros têm as mesmas palavras.

## A camada NeoForge

O código do próprio NeoForge, sem mudanças. O NeoForge é um Minecraft modificado, que não pode ser
distribuído. Então o kubers o monta no seu computador, com a sua cópia do jogo e a ferramenta do próprio
NeoForge. O que ele baixa é conferido com checksums conhecidos.

## Entre os dois

Quando há mods dos dois tipos, o NeoForge roda o jogo e o kubers transforma os mods de Fabric em mods que
ele consegue carregar. Depois, repassa energia, itens e fluidos, para que mods que não se conhecem
funcionem juntos.

## Os mods do kubers

Um arquivo `.krs` guarda um programa em WebAssembly, com as texturas dele. O programa só alcança o que o
kubers oferece: nada de arquivos nem internet. Quando ele falha ou trava, o kubers para o programa e o
começa de novo, e o jogo continua.

## Os princípios

- **Causas, não sintomas.** Uma causa é um problema, não importa quantos mods derrube.
- **Todo problema vem com uma saída**, em palavras que não exigem ler um log.
- **Nunca acusar errado.** O que não dá para saber não é relatado, e o que é só provável é dito assim.
- **Tudo de uma vez.** Você nunca conserta um problema para descobrir o próximo.
