let
  eval = expr: import (builtins.toFile "expr.nix" expr);
in
[
  (eval "{ inherit __curPos; } ? __curPos")
  (eval "builtins.typeOf { inherit __curPos; }.__curPos")
  (eval "with { }; { inherit __curPos; } ? __curPos")
  (eval "with { }; builtins.typeOf { inherit __curPos; }.__curPos")
]
