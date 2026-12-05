`attrset.x or y` takes precedence over list element separation,
therefore expression 1 parses into one element.
For historical reasons, `or` in an argument position without attribute selection
[parses] into function application with the precedence of attribute selection,
which means expression 2 parses into `[ (id or) "else" ]`.

[parses]: https://github.com/NixOS/nix/blob/4c9c2490ff10c6fc30f9675273af989569cf37da/src/libexpr/parser.y#L334-L342
