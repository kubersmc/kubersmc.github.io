---
title: Seu primeiro mod
source: 86162bf7b615
---

Este mod cria um presente, um bloco que deixa uma surpresa quando alguém abre.

**1. Comece.** O nome da pasta vira o id do mod: letras minúsculas, números e `_`.

{{code}}

O que você tem agora é um mod inteiro, com uma lâmpada:

{{code}}

**2. Desenhe.** Salve um PNG de 16 por 16 pixels em `assets/my_gifts/textures/block/gift.png`. Enquanto não
tiver um, serve uma cópia do `lamp.png`, que está na mesma pasta.

**3. Escreva.** Troque todo o conteúdo de `src/lib.rs` por isto:

{{code}}

**4. Teste sem o jogo.** Isto roda o teste do final, em um pequeno mundo que faz o papel do Minecraft:

{{code}}

**5. Teste no jogo.** Deixe este comando rodando. Ele compila o mod, coloca na instância, e repete os dois
sempre que você salva um arquivo:

{{code}}

A instância é uma pasta como `~/.local/share/PrismLauncher/instances/My mods`, que o launcher abre com o botão
de pasta. Agora abra o jogo pelo launcher. O presente está no inventário criativo, em *kubers Mods*, ou vem com
`/give @s my_gifts:gift`.

**6. Mude enquanto joga.** Coloque outro prêmio, troque o `3` por `4`, e salve. O jogo avisa que a versão nova
está rodando, e o próximo presente já pode ter o prêmio. Só blocos, itens, criaturas e coisas assim, quando são
novos, precisam que o jogo seja aberto de novo.

**7. Dê a outras pessoas.** Isto cria o `my_gifts-0.1.0.krs`:

{{code}}

Os jogadores colocam esse arquivo na pasta `mods`, ao lado de mods de qualquer outro tipo. Ele roda em qualquer
sistema, mas só com o kubers. Aumente a `version` no `Cargo.toml` a cada versão que você distribuir.
