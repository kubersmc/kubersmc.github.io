---
title: Loading faster
description: The work that kubers spares the game while it opens.
---

With NeoForge on Minecraft 1.21.1 or newer, kubers spares the game work that it repeats while
loading. This happens by itself, whether NeoForge came from kubers or was installed. The mods and the
instance are not changed.

- It no longer reads through every mod's files again and again.
- It prepares the blocks of different mods at the same time, without ever running a mod alongside
  itself.
- It keeps older versions of Java from comparing every mod with all others.

How much this gains depends on the mods and on the computer.

## Turn it off

If you suspect it of a problem, run the game once without it. In the wrapper command, write:

```sh
kubers run --no-boost --
```

If the problem is gone then, please
[report it](../../project/contributing/#report-a-mod-that-does-not-work).
