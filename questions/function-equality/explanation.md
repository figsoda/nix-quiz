Equality checks for list elements [short circuit] if both values have the same address.
This behavior came from a hack added in 2010.

```cpp
/* !!! Hack to support some old broken code that relies on pointer
   equality tests between sets.  (Specifically, builderDefs calls
   uniqList on a list of sets.)  Will remove this eventually. */
if (&v1 == &v2)
    return true;
```

`lib.id`s create thunks that are different objects in memory,
so they fall back to function equality checks that always return `false`.
Binding `id` to a variable avoids the lookup in equality checks,
which lets expression 2 short circuit.
`with lib; id` turns into a [lookup] and works the same way as `lib.id` does here.

[short circuit]: https://github.com/NixOS/nix/blob/4c9c2490ff10c6fc30f9675273af989569cf37da/src/libexpr/eval.cc#L2935-L2939
[lookup]: https://github.com/NixOS/nix/blob/4c9c2490ff10c6fc30f9675273af989569cf37da/src/libexpr/eval.cc#L937-L941
