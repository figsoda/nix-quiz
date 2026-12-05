Attrset equality short circuits to comparing `outPath` [if] both sides have
`type = "derivation"`.
The `type` check forces the left operand first, which causes expression 2 to `throw`.
Expression 1 lives the derivation check and returns `false` from the size check.

[if]: https://github.com/NixOS/nix/blob/4c9c2490ff10c6fc30f9675273af989569cf37da/src/libexpr/eval.cc#L2980
