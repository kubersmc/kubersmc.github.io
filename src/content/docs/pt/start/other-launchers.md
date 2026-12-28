---
title: Outros launchers
description: Use o kubers no Prism Launcher, PolyMC, MultiMC e outros.
---

Você não precisa trocar de launcher para usar o kubers.

## Prism Launcher, PolyMC e MultiMC

```sh
kubers setup
```

![A janela do kubers setup, com uma lista de instâncias e uma chave em cada uma.](/images/setup.png)

1. **Feche o launcher.** Aberto, ele desfaria as mudanças.
2. Ligue o kubers em uma instância, ou crie uma nova.
3. Coloque mods na pasta de mods dela, abra o launcher e jogue.

O kubers copia a si mesmo para a pasta do launcher e entra no comando de wrapper da instância. Se
você já tinha um comando ali, ele continua funcionando. Desligar o kubers deixa tudo como era, e
os mods e mundos não são tocados.

Depois de compilar um kubers mais novo, abra o `kubers setup` de novo. Ele avisa quando o launcher
tem outra versão e oferece usar esta.

## Qualquer outro launcher

Se o launcher consegue rodar o jogo com outro programa, o que costuma se chamar *wrapper command*,
use:

```sh
/caminho/para/kubers run --
```

## Com ou sem loader

| A instância tem | O que o kubers faz |
| --- | --- |
| Só o Minecraft | Carrega os mods ele mesmo. Veja [em quais versões](../../playing/compatibility/). |
| Fabric Loader | Confere os mods e explica crashes. |
| NeoForge | O mesmo, e o jogo carrega mais rápido. |

Uma instância que já tem um loader fica com ele. Para misturar mods de Fabric e NeoForge, crie uma
**sem** loader.
