---
title: Checking mods
description: Find what is missing, outdated or in conflict before the game opens.
---

kubers checks the mods every time you play. You can also check any folder without opening the game:

```sh
kubers check ~/path/to/instance
```

```text
Minecraft 26.1.2 · NeoForge 26.1.2.130 + Fabric · 60 mods

The game will not start because of 3 problems:

✗ The mod "cyclopscore" is not installed
  • CommonCapabilities needs: 1.31.10 or newer
  • IntegratedDynamics needs: 1.32.0 or newer
  • IntegratedDynamics-Compat needs: 1.31.0 or newer
  → Download "cyclopscore", version: 1.32.0 or newer
    https://modrinth.com/mods?q=cyclopscore

…
```

## How to read it

- **✗** is a cause. However many mods it takes down, it is listed once.
- **•** says who is affected, and what each one asks for.
- **→** is what to do. The version it names suits all of them.

All causes come at once, so you do not fix one only to find the next. Mods that stop only because of
another one are counted, not listed as errors.

*Warnings* do not keep the game from opening. An example is a mod that is there twice.

## What it finds

- Mods that are not installed, too old or too new for others.
- Mods for another version of Minecraft or of the loader.
- Mods that do not work together, according to their authors.
- Mods for another loader, and files that are damaged.

It goes by what the mods say of themselves. A mod may use another without declaring it, so a clean
check can still end in a crash. For those there are the [explanations](../crashes/).

## Folders without a launcher

Instances of CurseForge, Prism Launcher and PolyMC are recognized. For any other folder, say which
game it is for:

```sh
kubers check ./mods --minecraft 1.21.1 --loader neoforge@21.1.224
```

For a server's mods, add `--server`. More in the [commands](../../reference/commands/#check).
