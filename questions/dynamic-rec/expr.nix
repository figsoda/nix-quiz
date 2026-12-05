let
  x = "a";
in
[
  (rec { ${"x" + ""} = "b"; y = x; }).y
  (rec { ${"${"x"}"} = "b"; y = x; }).y
  (rec { ${''${"x"}''} = "b"; y = x; }).y
]
