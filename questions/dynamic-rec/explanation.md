Only static attribute names bind in a `rec` attrset.
String [concatenations] and [interpolations] parse into `ExprConcatStrings` and are therefore considered dynamic.
Indented strings (`''`) however, [skip] concatenation if they have only one `ExprString` segment,
and `''${"x"}''` parses into the inner static `"x"`.

[concatenations]: https://github.com/NixOS/nix/blob/4c9c2490ff10c6fc30f9675273af989569cf37da/src/libexpr/parser.y#L311-L312
[interpolations]: https://github.com/NixOS/nix/blob/4c9c2490ff10c6fc30f9675273af989569cf37da/src/libexpr/parser.y#L397-L401
[skip]: https://github.com/NixOS/nix/blob/4c9c2490ff10c6fc30f9675273af989569cf37da/src/libexpr/include/nix/expr/parser-state.hh#L423-L427
