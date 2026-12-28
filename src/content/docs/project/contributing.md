---
title: Contributing
description: Report problems, tell which mods work, or write code.
---

## Report a mod that does not work

Open an [issue](https://github.com/kubersmc/project-kubers/issues) with:

- the version of Minecraft and of the mod;
- what kubers said;
- `logs/latest.log` or the crash report, from the game's folder.

It helps to know whether the mod works with its own loader, without kubers.

## Without GitHub

On the [Discord](https://discord.gg/HFmm7XczdH), in English and Portuguese, you can get help, show a
crash that kubers explained badly, or tell which mods work.

## Write code

kubers is written in Rust, with parts in Java for what runs inside the game.
[AGENTS.md](https://github.com/kubersmc/project-kubers/blob/main/AGENTS.md) holds the rules of the
project: how it is divided, what is known about the loaders, and what has to pass before a commit.

```sh
cargo fmt --all --check
cargo clippy --workspace --all-targets -- -D warnings
cargo test --workspace
```

## Improve this site

It has [a repository of its own](https://github.com/kubersmc/kubersmc.github.io). The pages under *Making
mods* come from
[the guide](https://github.com/kubersmc/project-kubers/blob/main/docs/making-mods.md) in the repository of
kubers, whose tests run the code in it.

## License

kubers is free software under the
[GNU Lesser General Public License](https://github.com/kubersmc/project-kubers/blob/main/LICENSE), version
2.1 or, at your option, any later version. It is not made by, or affiliated with, Mojang, Microsoft,
NeoForged or FabricMC.
