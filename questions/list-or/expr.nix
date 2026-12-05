let
  lib.id = x: x;
  or = _: "or";
in
[
  [ lib.id or "else" ]
  (with lib; [ id or "else" ])
]
