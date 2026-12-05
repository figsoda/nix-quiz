let
  x = "a";
  interpolated = s: builtins.match ".*a" s != null;
in
[
  (interpolated "$$${x}")
  (interpolated "$$$${x}")
  (interpolated "\$$${x}")
]
