"""Check the staged GitHub Pages tree for missing local links and assets."""
from html.parser import HTMLParser
from pathlib import Path
import re
import sys
from urllib.parse import unquote, urljoin, urlsplit

ORIGIN = "https://corporis.github.io"
BASE = "/Web/"
ROOT = Path(sys.argv[1])


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.urls = []

    def handle_starttag(self, tag, attrs):
        if tag in {"a", "img", "link", "script", "source", "video"}:
            self.urls.extend(value for key, value in attrs if key in {"href", "src", "poster"} and value)


def bad_link(file, value):
    url = urlsplit(urljoin(f"{ORIGIN}{BASE}{file.relative_to(ROOT).as_posix()}", value))
    if url.netloc != urlsplit(ORIGIN).netloc:
        return False
    if not url.path.startswith(BASE):
        return True
    target = ROOT / unquote(url.path[len(BASE):])
    return not target.is_file() and not (target / "index.html").is_file()


errors = []
for route in ("index.html", "nervi/index.html", "nervi/docs/index.html", "cordis/index.html", "cordis/docs/index.html", "cordis/sdk/index.html"):
    if not (ROOT / route).is_file():
        errors.append(f"Missing generated route: {route}")
for product in ("nervi", "cordis"):
    if not any((ROOT / product / "static").glob("search_index.*.json")):
        errors.append(f"Missing search index: {product}")
checked = set()
for file in ROOT.rglob("*.html"):
    links = Links()
    links.feed(file.read_text())
    checked.update((file, url) for url in links.urls)
for file in ROOT.rglob("*.css"):
    checked.update((file, url.strip("\"'")) for url in re.findall(r"url\(([^)]+)\)", file.read_text()))
errors.extend(f"{file.relative_to(ROOT)}: {url}" for file, url in sorted(checked) if bad_link(file, url))
if errors:
    sys.exit("\n".join(errors))
print(f"Verified {len(checked)} staged HTML/CSS references and both search indexes.")
