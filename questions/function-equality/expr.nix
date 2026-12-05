let
  lib.id = x: x;
in
[
  ([ lib.id ] == [ lib.id ])
  (let inherit (lib) id; in [ id ] == [ id ])
  (with lib; [ id ] == [ id ])
]
