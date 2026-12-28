---
title: Arquivos e pastas
description: Onde o kubers guarda instâncias, configurações e o que ele baixa.
---

## O launcher

Tudo fica em uma pasta só:

| Sistema | Pasta |
| --- | --- |
| Linux | `~/.local/share/kubers`, ou dentro de `$XDG_DATA_HOME` |
| Windows | `%APPDATA%\kubers` |
| macOS | `~/Library/Application Support/kubers` |

```text
kubers/
├── accounts.json     as contas
├── instances/
│   └── <instância>/
│       ├── kubers.json    as configurações dela
│       ├── kubers.log     o que foi dito na última vez que rodou
│       └── game/          mods, mundos, configs e capturas de tela
├── versions/         o Minecraft, usado por todas as instâncias
├── libraries/
├── assets/
└── java/
```

Para fazer backup de uma instância, copie a pasta dela. Os mundos ficam em `game/saves`.

## Na pasta do jogo

| Onde | O quê |
| --- | --- |
| `mods/` | Os mods, `.jar` e `.krs`. |
| `.kubers/` | O que o kubers prepara para rodar os mods, como o NeoForge. É refeito quando falta. |
| `logs/latest.log` | O log do jogo, com os erros dos mods. |
| `crash-reports/` | Os relatórios de crash do jogo. |
| `kubers/<mod>.dat`, em um mundo | O que um mod `.krs` lembra ali. Pertence ao mundo: não apague. |

## Configurações

| Onde | O quê |
| --- | --- |
| `~/.config/kubers/curseforge.key` | [Sua chave do CurseForge](../../start/install/#curseforge-na-sua-própria-cópia), se tiver uma. |
