---
title: How it works
description: What kubers does between the launcher and the game.
---

![Fabric mods sit on the Fabric layer, NeoForge mods on the NeoForge layer, and kubers mods need no layer. All sit on kubers, which runs Minecraft.](/images/layers.png)

## The program

kubers is a program, written in Rust, that starts the game and outlives it. That is why it can check
the mods before, and still explain what happened after a crash. From the outside, the game runs as it
would without kubers: the same folder, output and exit code.

If something goes wrong in kubers, the game opens anyway. There is one exception: when kubers itself
has to load the mods and cannot, it leaves the game closed, for otherwise your worlds would lose what
is theirs.

## The Fabric layer

A loader written for kubers. It behaves as Fabric Loader does and offers mods the same API. When they
fail, it words the errors in the same way.

## The NeoForge layer

NeoForge's own code, unchanged. NeoForge is a changed Minecraft, which may not be passed around, so
kubers makes it on your computer, from your copy of the game and with NeoForge's own tool. What it
downloads is checked against known checksums.

## Between the two

When mods of both kinds are there, NeoForge runs the game and kubers turns the Fabric mods into ones
that it can load. It then passes on power, items and fluids, so that mods which know nothing of each
other work together.

## The mods of kubers

A `.krs` file holds a program in WebAssembly, with its textures. The program reaches only what kubers
offers it: no files and no internet. When it fails or gets stuck, kubers stops it and starts it afresh,
and the game goes on.

## What it goes by

- **Root causes, not symptoms.** One cause is one problem, however many mods it takes down.
- **Every problem comes with a way out**, in words that need no log.
- **Never accuse wrongly.** What cannot be known is not reported, and what is only likely is said to
  be.
- **Everything at once.** You never fix one problem to discover the next.
