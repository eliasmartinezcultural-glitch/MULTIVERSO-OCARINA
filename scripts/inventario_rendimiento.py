from html.parser import HTMLParser
from pathlib import Path
import gzip

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "index.html"

class Assets(HTMLParser):
    def __init__(self):
        super().__init__()
        self.css = []
        self.js = []

    def handle_starttag(self, tag, raw_attrs):
        attrs = dict(raw_attrs)
        if tag == "link" and "stylesheet" in attrs.get("rel", "").lower().split():
            self.css.append(attrs.get("href", "").split("?", 1)[0])
        if tag == "script" and attrs.get("src"):
            self.js.append(attrs["src"].split("?", 1)[0])

def size_report(paths):
    rows = []
    for path in paths:
        file = ROOT / path
        if not file.is_file():
            raise SystemExit(f"ERROR: recurso enlazado inexistente: {path}")
        raw = file.read_bytes()
        rows.append((path, len(raw), len(gzip.compress(raw, compresslevel=9, mtime=0))))
    return rows

if not INDEX.is_file():
    raise SystemExit("ERROR: no existe index.html.")

parser = Assets()
parser.feed(INDEX.read_text(encoding="utf-8"))
css = size_report(parser.css)
js = size_report(parser.js)

def report(label, rows):
    raw = sum(row[1] for row in rows)
    zipped = sum(row[2] for row in rows)
    print(f"{label}: {len(rows)} archivos · {raw:,} bytes sin comprimir · {zipped:,} bytes comprimidos individualmente")
    for path, size, compressed in sorted(rows, key=lambda row: row[1], reverse=True)[:5]:
        print(f"  {size:>9,} B · {compressed:>8,} B gzip · {path}")
    return raw

css_raw = report("CSS inicial", css)
js_raw = report("JavaScript inicial", js)
print(f"Huella combinada CSS + JS: {css_raw + js_raw:,} bytes sin comprimir.")
if len(css) > 10:
    print(f"AVISO: {len(css)} hojas CSS enlazadas. Evaluar consolidación preservando el orden de cascada.")
if css_raw > 200_000:
    print("AVISO: CSS inicial supera 200 KB sin comprimir; medir transferencia y renderizado antes de optimizar.")
if js_raw > 150_000:
    print("AVISO: JavaScript inicial supera 150 KB sin comprimir; evaluar carga diferida por funcionalidad.")
