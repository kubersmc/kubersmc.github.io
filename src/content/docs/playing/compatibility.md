---
title: What works
description: The versions of Minecraft and the kinds of mods that kubers takes.
---

## By version of Minecraft

| | Minecraft |
| --- | --- |
| Fabric mods, without Fabric Loader | 26.1 or newer |
| NeoForge mods, without installing NeoForge | 26.1.2, 26.2, 26.3 and 26.4.1 |
| Both in one game | 26.1.2 |
| Mods made for kubers (`.krs`) | 26.1.2 |
| Checks and crash explanations, with NeoForge installed | 1.20.5 or newer |
| Checks and crash explanations, with Fabric Loader installed | any |
| Faster loading | 1.21.1 or newer, with NeoForge |

If you do not know which to pick, take **26.1.2**: everything works there.

## What does not work yet

- **Dedicated servers.** Mods load only in the game that a player opens. `kubers check --server`
  can still check a server's mods.
- **Forge and Quilt mods.** kubers recognizes them and says so, but does not load them.
- **Fabric mods for versions before 26.1.** They are written against names that Minecraft no
  longer has. Use them with Fabric Loader, and kubers still checks them and explains crashes.
- **Windows and macOS** are untested.
- **Microsoft accounts** in the launcher are still to come. With
  [another launcher](../../start/other-launchers/), its own accounts work as always.
