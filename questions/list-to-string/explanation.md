When coercing a nested list to string, nix only adds a space [if] the list is not
empty (`v2` is the element).

```cpp
if (n < v.listSize() - 1
    /* !!! not quite correct */
    && (!v2->isList() || v2->listSize() != 0))
    result += " ";
```

Both `[ ]` and `[ [ ] ]` coerce to an empty string,
but since `[ [ ] ]` has an element, nix appends an extra space.

[if]: https://github.com/NixOS/nix/blob/4c9c2490ff10c6fc30f9675273af989569cf37da/src/libexpr/eval.cc#L2580-L2583
