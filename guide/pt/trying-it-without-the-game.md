---
title: Testar sem o jogo
source: 0a1664e3d6a1
---

`kubers_mod::testing::Game` faz o papel do jogo no `cargo test`. Ele tem um jogador que usa blocos, come, escreve
comandos e anda por aí, e um tempo que passa na hora:

{{code}}

`Bomb::at(place)` devolve o bloco com todos os campos, para você olhar dentro. Há muito mais para o que um mod tem:
`put_in`, `take_out`, `charge` e `press` para máquinas, `pour` e `draw` para tanques, `mine`, `dress` e `hit_mob` para
equipamentos, e `use_mob` para criaturas. `try_break`, `harm`, `chat` e outros disparam eventos, `use_command`
escreve um comando, e `call_hook` chama um gancho. `reopen` fecha o mundo e abre de novo.

Isso não é o jogo: o que outros blocos e criaturas fazem não acontece ali. Todos os mods para começar têm testes
assim.
