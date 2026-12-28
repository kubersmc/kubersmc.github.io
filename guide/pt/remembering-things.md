---
title: Lembrar das coisas
source: 99c7ac73aa0c
---

O que um **bloco ou criatura** lembra são os campos dele, como mostrado acima. O que é do **mod inteiro** vai em um
`Saved`, com lugares, jogadores e criaturas dentro, se você quiser:

{{code}}

Não chame `get` de novo enquanto ainda está com ele: o mod para com um erro. Para um tipo seu, derive `Serialize` e
`Deserialize` do serde e coloque `#[serde(default)]` nele, para que uma versão mais nova do mod possa lembrar de
mais coisas.

Tudo isso também passa para uma versão nova do mod, quando o `kubers dev` traz uma. Um campo que não existia antes
começa com o valor padrão.
