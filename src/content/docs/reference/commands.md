---
title: Commands
description: Every command of kubers and its options.
---

```sh
kubers [COMMAND]
```

Without a command, kubers opens its launcher. `kubers help <command>` shows the same as this page.

## check

Checks whether the mods of an instance can run together. [How to read it](../../playing/checking/).

```sh
kubers check [OPTIONS] [PATH]
```

`PATH` is the instance's folder or its mods folder, and the current one when left out.

| Option | |
| --- | --- |
| `--minecraft <VERSION>` | The Minecraft version, when it cannot be found out. |
| `--loader <LOADER>` | The mod loader and its version, such as `neoforge@21.1.224`. |
| `--server` | Checks for a dedicated server instead of the game. |
| `--lang <en\|pt>` | The report's language. The system's when left out. |

The exit code is 0 when the mods can run, and 1 when they cannot or the check itself failed.

## run

Runs the game and explains what happened if it crashes. Made to be a launcher's
[wrapper command](../../start/other-launchers/#any-other-launcher).

```sh
kubers run [OPTIONS] -- <COMMAND>...
```

| Option | |
| --- | --- |
| `--no-boost` | Leaves the game's loading as it is, [without the speedups](../../playing/loading/). |
| `--lang <en\|pt>` | The report's language. |

The game sees what it would without kubers, and its exit code is passed on.

## explain

Explains a crash that [already happened](../../playing/crashes/#explain-an-old-crash).

```sh
kubers explain [--lang <en|pt>] [PATH]
```

`PATH` is the crash report, or the instance's folder for its latest one. Java's own `hs_err_pid` files
work too.

## setup

Opens the window that turns kubers on in [other launchers](../../start/other-launchers/).

## new

Starts a mod of kubers' own in a new folder, whose name becomes the mod's id.

```sh
kubers new [--from <MOD>] <PATH>
```

| `--from` | |
| --- | --- |
| `lamp` | A block with two looks, and an item that works from afar. The default. |
| `machine` | Machines with slots, energy and a screen, for the pipes of all mods. |
| `gear` | An ore to find, with tools and armor that can do more. |
| `creature` | A monster that calls for help, and animals, one with a body of its own. |
| `press` | A machine with tanks, and a fluid that players can pour out. |
| `rules` | Changes to Minecraft itself: its items, creatures, rules and methods. |
| `wand` | An item that mines whole veins, and food that heals. |
| `lucky` | A block full of surprises, and monsters that drop something new. |
| `homes` | Commands for a server: `/sethome` and `/home`. |
| `shop` | A screen with buttons that trade emeralds for things. |

## build

Builds a mod from its folder into a `.krs` file.

```sh
kubers build [PATH]
```

## dev

Builds a mod again whenever it changes, and has the running game take it over.

```sh
kubers dev --game <INSTANCE> [PATH]
```

`--game` is the folder of the instance to try it in. See
[your first mod](../../making-mods/your-first-mod/).
