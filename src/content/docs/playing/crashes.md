---
title: Understanding crashes
description: What kubers says when the game closes, and how to explain an old crash.
---

kubers starts the game and outlives it. When the game crashes, it reads the crash report, finds the
mod behind it and says what to do.

```text
The game stopped because of an error:

✗ 2 mods were made for another version of NeoForge
  • Naturalist
  • TerraBlender
  → Look for a version of these mods made for your NeoForge, or remove them

✗ The mod "Cloth Config API" is not installed
  Needed by: More Culling
  → Download "Cloth Config API", version: the one for your Minecraft and loader
    https://modrinth.com/mods?q=Cloth+Config+API
```

In the launcher of kubers, this shows on the instance. In another launcher, it is at the end of the
instance's log window.

## Explain an old crash

It works with any launcher, and also without kubers having run the game:

```sh
kubers explain ~/path/to/instance        # its latest crash
kubers explain ./crash-reports/crash.txt
```

Keep the report in its instance. kubers looks at the mods beside it to find who is to blame.

## What it can tell

| kubers says | What is behind it |
| --- | --- |
| A mod is not installed | A mod used another that is not there, even if it never declared it. |
| Mods were made for another version | They look for something that the loader no longer has. |
| *Main suspect* | The mod whose code failed, or that used a library wrongly. |
| A mod could not change the game | It is for another version, or two mods change the same place. |
| A block, creature or item broke the game | Something in the world. It names the thing and its mod. |
| The game ran out of memory | Give it more in the settings. |
| The graphics driver crashed | Update it. If it goes on, try without shaders. |
| The game's own files are missing | No mod is to blame. The launcher has to download them. |

When kubers cannot tell which mod it was, it says so instead of guessing.

## Language

Reports are in English or Portuguese, by the system's language. `--lang en` and `--lang pt` choose
one.
