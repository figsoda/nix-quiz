When the nix lexer sees a `$` in a string,
it also tries to consume the next character that is not `\` or `{`,
acting like an escape sequence for string interpolations.
The lexer sees expression 1 as `$$|${x}` and expression 2 as `$$|$$|{x}`.
`\` always escapes the next character, so expression 3 is parsed as `\$|$$|{x}`.
