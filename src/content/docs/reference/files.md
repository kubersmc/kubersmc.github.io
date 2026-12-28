---
title: Files and folders
description: Where kubers keeps instances, settings and what it downloads.
---

## The launcher

All of it is in one folder:

| System | Folder |
| --- | --- |
| Linux | `~/.local/share/kubers`, or below `$XDG_DATA_HOME` |
| Windows | `%APPDATA%\kubers` |
| macOS | `~/Library/Application Support/kubers` |

```text
kubers/
├── accounts.json     the accounts
├── instances/
│   └── <instance>/
│       ├── kubers.json    its settings
│       ├── kubers.log     what was said the last time it ran
│       └── game/          mods, worlds, configs and screenshots
├── versions/         Minecraft, shared by all instances
├── libraries/
├── assets/
└── java/
```

To back an instance up, copy its folder. The worlds are in `game/saves`.

## In the game's folder

| Where | What |
| --- | --- |
| `mods/` | The mods, `.jar` and `.krs`. |
| `.kubers/` | What kubers makes to run the mods, such as NeoForge. It is made again when missing. |
| `logs/latest.log` | The game's log, with the errors of mods. |
| `crash-reports/` | The game's crash reports. |
| `kubers/<mod>.dat`, in a world | What a `.krs` mod remembers there. It belongs to the world: do not delete it. |

## Settings

| Where | What |
| --- | --- |
| `~/.config/kubers/curseforge.key` | [Your key for CurseForge](../../start/install/#curseforge-in-your-own-build), if you have one. |
