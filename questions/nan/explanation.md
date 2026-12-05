Expressions 1 and 2 short circuit before comparing the `nan`s since `0 < 1`.
`nan + 1` is still `nan`, and `nan < nan` is false per IEEE 754.
`x >= y` [parses] into `!(x < y)`, so expression 4 follows the same logic and evaluates to `true`.

[parses]: https://github.com/NixOS/nix/blob/4c9c2490ff10c6fc30f9675273af989569cf37da/src/libexpr/parser.y#L305
