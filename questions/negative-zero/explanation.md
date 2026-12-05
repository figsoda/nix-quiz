`x + x` parses into an `ExprConcatStrings` as numerical additions do,
which adds the two numbers using an [accumulator] starting at positive zero,
making expression 1 evaluate to `0`.
Unlike `__sub` which works like `-`, `__add` differs from `+`, and adds the 2
numbers without an accumulator using the same primop as `builtins.add`.

[accumulator]: https://github.com/NixOS/nix/blob/4c9c2490ff10c6fc30f9675273af989569cf37da/src/libexpr/eval.cc#L2106
