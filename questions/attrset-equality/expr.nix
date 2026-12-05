let
  x = { };
  y.type = throw ":(";
in
[
  (x == y)
  (y == x)
]
