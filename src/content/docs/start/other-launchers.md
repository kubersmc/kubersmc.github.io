---
title: Other launchers
description: Use kubers in Prism Launcher, PolyMC, MultiMC and others.
---

You do not have to change launchers to use kubers.

## Prism Launcher, PolyMC and MultiMC

```sh
kubers setup
```

![The window of kubers setup, with a list of instances and a switch on each.](/images/setup.png)

1. **Close the launcher.** While open, it would undo the changes.
2. Turn kubers on for an instance, or press *New instance*.
3. Put mods in its mods folder, open the launcher and play.

kubers copies itself into the launcher's folder and puts itself in the instance's wrapper
command. If you had a command there, it goes on working. Turning kubers off puts everything back
as it was, and the mods and worlds are untouched.

After building a newer kubers, open `kubers setup` again. It says when the launcher has another
version, and *Use this version* replaces it.

## Any other launcher

If the launcher can run the game with another program, often called a *wrapper command*, set it to:

```sh
/path/to/kubers run --
```

## With or without a loader

| The instance has | What kubers does |
| --- | --- |
| Minecraft alone | Loads the mods itself. See [which versions](../../playing/compatibility/). |
| Fabric Loader | Checks the mods and explains crashes. |
| NeoForge | The same, and the game loads faster. |

An instance that has a loader keeps it. To mix Fabric and NeoForge mods, make one **without** a
loader.
