The `eval` helper turns fatal `undefined variable` errors into error values.
`__curPos` is a special identifier and cannot be `inherit`ed directly,
causing the first 2 expressions to fail.
The empty `with`s [delay] the lookup of the nonexistent`__curPos` variable.
`?` only forces the attribute names, and is lazy enough to not evaluate `__curPos`.
Expression 4 forces `__curPos` with `typeOf` and therefore fails with `undefined variable`.

[delay]: https://github.com/NixOS/nix/blob/4c9c2490ff10c6fc30f9675273af989569cf37da/src/libexpr/nixexpr.cc#L341-L348
