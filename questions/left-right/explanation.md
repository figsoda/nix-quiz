`right` is [one] of nix's `StaticEvalSymbols`, alongside symbols like `outputHash` and `wrong`.
They are evaluated first in an attrset comparison before other names like `left`.

[one]: https://github.com/NixOS/nix/blob/4c9c2490ff10c6fc30f9675273af989569cf37da/src/libexpr/include/nix/expr/eval.hh#L255
