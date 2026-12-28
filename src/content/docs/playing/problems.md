---
title: Common problems
description: What to do when something in kubers does not go as expected.
---

## CurseForge is not available

The copy of kubers has no key for CurseForge, as with every one that you build yourself. Use Modrinth,
or [add a key of your own](../../start/install/#curseforge-in-your-own-build).

## The game was not opened

> The game was not opened: its mods could not be made ready

kubers had to load the mods and could not, so it left the game closed. Without them, the game would
remove everything of theirs from your worlds. The reason is in the message, and often it is the
internet: the first time, there is something to download.

## My mods do not load

- Does the version of Minecraft [take that kind of mod](../compatibility/)?
- In another launcher, is kubers on for that instance? See
  [other launchers](../../start/other-launchers/).
- Does the instance have a loader installed? Then only the mods of that loader load. Mixing needs one
  without a loader.

## My inventory is gone

In offline accounts, the inventory belongs to the account's name. Go back to the name you had, with
the same capital letters.

## The instance does not show in kubers setup

It works with Prism Launcher, PolyMC and MultiMC. If the launcher is in a folder of its own, type it
in the window: it is the one with `prismlauncher.cfg`, `polymc.cfg` or `multimc.cfg` in it.

## The game closed and I do not know why

```sh
kubers explain ~/path/to/instance
```

If the explanation does not help, bring it to the [Discord](https://discord.gg/HFmm7XczdH) with the
crash report. A crash that kubers explains badly is a bug of kubers.
