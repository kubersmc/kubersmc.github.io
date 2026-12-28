---
title: Mods and modpacks
description: Find, install, turn off and remove mods in the launcher.
---

## Find mods

*Discover* searches Modrinth and CurseForge. You can narrow it down by instance or version, by
category and by loader, change the order, and hide what is installed already.

Each mod has a page inside kubers, with what its author wrote and the button to install it.

## Install

*Install* puts the mod in the instance you choose, **along with the mods it needs**. When an
instance gets mods of both kinds, kubers also puts the port of Fabric's API in place of the
original. More about that in [mixing mods](../mixing/).

You can also put `.jar` and `.krs` files in the instance's mods folder yourself.

## Modpacks

A modpack becomes an instance of its own. Pick one in *Discover* or in *New instance*. kubers reads
those of Modrinth and of CurseForge.

## "Almost there"

Some authors only allow downloads from CurseForge's site, and kubers respects that. It first looks
for the very same file on Modrinth. For the rest, it opens the pages in your browser. Download the
files as usual, and kubers takes each one from your downloads folder to its place.

## Turn off or remove

Open the instance and its *Mods*. Turning off *In use* keeps the file, but the game no longer loads
it. *Remove* deletes it.

:::caution
A world loses what a mod added when you open it without that mod. Make a backup before removing one
that adds blocks, items or creatures.
:::
