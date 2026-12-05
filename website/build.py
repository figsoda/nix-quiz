import sys
from pathlib import Path
from shutil import copytree
from typing import ClassVar

import yaml
from jinja2 import Environment, FileSystemLoader
from markdown_it import MarkdownIt
from PIL import Image, ImageDraw, ImageFont
from pygments import highlight
from pygments.formatters.html import HtmlFormatter
from pygments.lexer import inherit
from pygments.lexers import get_lexer_by_name
from pygments.lexers.nix import NixLexer
from pygments.token import Error, Name, String
from pygments.util import ClassNotFound


class AnswerLexer(NixLexer):
    tokens: ClassVar = {
        "root": [
            (r"«error»|^syntax error$|^undefined variable$", Error),
            (r"«lambda [^»]+»", Name.Function),
            inherit,
        ],
    }


out = Path(sys.argv[1])
loader = FileSystemLoader("website/templates")
index = Environment(loader=loader, autoescape=True).get_template("index.html")
questions = sorted(entry.name for entry in Path("questions").glob("*/"))

nix = NixLexer()
answer_lexer = AnswerLexer()
html = HtmlFormatter(nowrap=True)


def highlight_answer(answer: str) -> str:
    return highlight(answer, answer_lexer, html)


def highlight_fence(code: str, lang: str, _: str) -> str:
    try:
        lexer = get_lexer_by_name(lang)
    except ClassNotFound:
        return ""
    return highlight(code, lexer, html)


md = MarkdownIt(options_update={"html": False, "highlight": highlight_fence})
out.mkdir(parents=True, exist_ok=True)
(out / "index.html").write_text(index.render(questions=questions))

for name in questions:
    question = Path("questions") / name
    page = out / name
    page.mkdir(exist_ok=True)
    rendered = index.render(
        choices=yaml.safe_load((question / "choices.yml").read_text()),
        explanation=md.render((question / "explanation.md").read_text()),
        expr=highlight((question / "expr.nix").read_text(), nix, html),
        highlight_answer=highlight_answer,
        name=name,
        questions=questions,
    )
    (page / "index.html").write_text(rendered)

bg = "#1f2227"
fg = "#abb2bf"
green = "#98c379"
font = ImageFont.truetype(out / "fonts/jetbrains-mono.woff2")

fav = Image.new("RGB", (64, 64), bg)
fav_font = font.font_variant(size=48)
fav_draw = ImageDraw.Draw(fav)
fav_pos = (fav.width / 2, fav.height / 2)
fav_draw.text(fav_pos, ":)", font=fav_font, fill=green, anchor="mm")
fav.save(out / "favicon.png")

preview = Image.new("RGB", (1200, 630), bg)
preview_font = font.font_variant(size=120)
preview_expr = """${''${"x"}''}"""
preview_draw = ImageDraw.Draw(preview)
preview_left = (preview.width - preview_font.getlength(preview_expr)) / 2
for _, token, text in nix.get_tokens_unprocessed(preview_expr):
    color = green if token in (String.Double, String.Multiline) else fg
    preview_pos = (preview_left, preview.height / 2)
    preview_draw.text(preview_pos, text, font=preview_font, fill=color, anchor="lm")
    preview_left += preview_font.getlength(text)
preview.save(out / "preview.png")

copytree("website/icons", out / "icons", dirs_exist_ok=True)
copytree("website/static", out, dirs_exist_ok=True)
