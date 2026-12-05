let
  nan = (builtins.fromTOML "x = nan").x;
in
[
  ([ 0 nan ] < [ 1 (nan + 1) ])
  ([ 0 nan ] >= [ 1 (nan + 1) ])
  ([ nan 0 ] < [ (nan + 1) 1 ])
  ([ nan 0 ] >= [ (nan + 1) 1 ])
]
