For historical reasons, `or` in an argument position without attribute selection
[parses] into function application with the precedence of attribute selection,
which means the expression parses into `[ (true or) false ]`.
`with` delays the variable lookup and avoids the fatal `undefined variable` error,
allowing `elemAt` to evaluate the `false` due to nix's laziness.

[parses]: https://github.com/NixOS/nix/blob/4c9c2490ff10c6fc30f9675273af989569cf37da/src/libexpr/parser.y#L334-L342
