---
title: Carregar mais rápido
description: O trabalho que o kubers poupa ao jogo enquanto ele abre.
---

Com NeoForge no Minecraft 1.21.1 ou mais novo, o kubers poupa o jogo de trabalho repetido enquanto
ele carrega. Isso acontece sozinho, tanto com o NeoForge que veio pelo kubers quanto com um
instalado. Os mods e a instância não são alterados.

- Ele não relê os arquivos de todos os mods várias vezes.
- Prepara os blocos de mods diferentes ao mesmo tempo, sem nunca rodar um mod em paralelo com ele
  mesmo.
- Evita que versões antigas do Java comparem cada mod com todos os outros.

O ganho depende dos mods e do computador.

## Desligar

Se desconfiar que isso causa um problema, rode o jogo uma vez sem. No comando de wrapper, escreva:

```sh
kubers run --no-boost --
```

Se o problema sumir, por favor
[conte para nós](../../project/contributing/#relatar-um-mod-que-não-funciona).
