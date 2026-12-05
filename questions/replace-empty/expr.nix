[
  (builtins.replaceStrings [ "" "a" ] [ "b" "c" ] "a")
  (builtins.replaceStrings [ "a" "" ] [ "c" "b" ] "a")
]
