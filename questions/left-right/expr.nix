let
  pair = left: right: {
    type = "pair";
    inherit left right;
  };
in
[
  (pair 1 (throw ":(") == pair 0 0)
  (pair (throw ":(") 1 == pair 0 0)
]
