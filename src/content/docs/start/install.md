---
title: Install kubers
description: What kubers needs, and how to build and open it.
---

There is nothing to download yet, so for now kubers has to be built. The
[Discord](https://discord.gg/HFmm7XczdH) will tell when the first release is out.

:::caution
kubers is young. Expect rough edges, and keep backups of your worlds.
:::

## What you need

- **Linux.** Windows and macOS are untested. Stopping the game from the launcher may stop
  kubers there, but leave the game open.
- **[Rust](https://rustup.rs)**.
- **A JDK, 21 or newer.** Parts of kubers are written in Java. This one is only for building:
  the Java that Minecraft runs on is downloaded by kubers itself.
- **Git**, to get the code.

## Build it

```sh
git clone https://github.com/kubersmc/project-kubers.git
cd project-kubers
cargo build --release
```

The first time takes a while. The program is then `target/release/kubers`, a single file that
you can put anywhere.

## Open it

Started without a command, as by a double click, kubers opens its launcher:

```sh
./target/release/kubers
```

From here, go on to [your first game](../first-game/). If you would rather stay with Prism
Launcher, PolyMC or MultiMC, see [other launchers](../other-launchers/).

## CurseForge in your own build

Mods from Modrinth work right away. CurseForge asks each program for a key, which is not in
the code. Without one, the launcher says that CurseForge is not available in this copy.

If you have a key [from CurseForge](https://console.curseforge.com), put it in
`~/.config/kubers/curseforge.key`, and keep it to yourself.

## Get a newer version

```sh
git pull
cargo build --release
```

Your instances stay as they are, for they are not in the folder of the code.
