---
title: Mixing Fabric and NeoForge
description: Run mods of both kinds in one game, and connect their machines.
---

On Minecraft **26.1.2**, Fabric and NeoForge mods go in the same mods folder.

![A workshop in the game, with machines of Fabric and NeoForge mods connected to each other.](/images/workshop.jpg)

## What you need

- An instance of Minecraft 26.1.2 **without a mod loader**.
- [Forgified Fabric API](https://modrinth.com/mod/forgified-fabric-api) instead of Fabric API. The
  original does not run beside NeoForge mods. In the launcher of kubers this happens by itself. With
  another launcher, replace the file yourself.

NeoForge mods need NeoForge's own code. The first time, kubers downloads it and puts it together
with your copy of the game.

## What passes between them

| | From Fabric to NeoForge | From NeoForge to Fabric |
| --- | --- | --- |
| Power | ✓ | ✓ |
| Items | ✓ | ✓ |
| Fluids | ✓ | ✓ |

One unit of Fabric's energy is one of NeoForge's. In the picture, a power cell from Powah and pipes
from Pipez, all NeoForge mods, run a grinder from Tech Reborn and fill a drawer from Extended
Drawers, both Fabric mods.

## Where it may fall short

Some Fabric mods change parts of the game that NeoForge has changed as well. Where such a change no
longer fits, kubers leaves it out and names it in the log, `logs/latest.log`. A detail of that mod
may then be missing.

If a mod does not work, [tell us](../../project/contributing/#report-a-mod-that-does-not-work): this
is where reports help most.
