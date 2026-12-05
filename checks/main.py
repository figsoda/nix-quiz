import re
import subprocess
import sys
from pathlib import Path

import yaml

normalize = re.compile(r"«(error|lambda [^ ]+)[^»]*»")
newline = re.compile(r"\s*\n\s*")

for question in Path("questions").glob("*/"):
    actual = subprocess.check_output(
        [
            "nix",
            "--extra-experimental-features",
            "nix-command",
            "eval",
            "-f",
            question / "expr.nix",
        ],
        text=True,
    )
    actual = normalize.sub(r"«\1»", actual.strip())
    actual = newline.sub(" ", actual)

    with (question / "choices.yml").open() as choices:
        expected = yaml.safe_load(choices)["answer"]
    expected = newline.sub(" ", expected.strip())

    if actual != expected:
        print(f"{question.name}:")
        print(f"  expected {expected!r}")
        print(f"    actual {actual!r}")
        sys.exit(1)
