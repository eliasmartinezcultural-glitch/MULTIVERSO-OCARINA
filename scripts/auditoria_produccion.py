from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "index.html"
errors = []
warnings = []

class Assets(HTMLParser):
    def __init__(self):
        super().__init__()
        self.css, self.js = [], []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "link" and "stylesheet" in a.get("rel", "").lower().split():
            self.css.append(a.get("href", "").split("?", 1)[0])
        if tag == "script" and a.get("src"):
            self.js.append(a["src"].split("?", 1)[0])

if not INDEX.is_file():
    raise SystemExit("ERROR: falta index.html.")

html = INDEX.read_text(encoding="utf-8")
assets = Assets()
assets.feed(html)

for path in assets.css + assets.js:
    if not (ROOT / path).is_file():
        errors.append("Recurso inicial inexistente: " + path)

if len(assets.css) > 12:
    warnings.append(f"La portada carga {len(assets.css)} hojas CSS. Consolidar solo después de pruebas de regresión.")
if len(assets.js) > 6:
    warnings.append(f"La portada carga {len(assets.js)} scripts. Mantener la carga diferida.")

image_paths = re.findall(r'<img[^>]+src="(assets/img/mundos/[^"]+)"', html)
if len(image_paths) != 9 or len(set(image_paths)) != 9:
    errors.append("Las nueve puertas necesitan nueve recursos visuales únicos.")
for path in image_paths:
    file = ROOT / path
    if not file.is_file():
        errors.append("Imagen no encontrada: " + path)
    elif file.stat().st_size > 120_000:
        warnings.append("Imagen pesada para una tarjeta móvil: " + path)

portrait = ROOT / "assets/img/rosa-benita-bustos.jpg"
if not portrait.is_file():
    errors.append("No se encuentra el retrato de la dedicatoria.")
elif portrait.stat().st_size > 500_000:
    warnings.append("El retrato de la dedicatoria supera 500 KB; evaluar compresión sin pérdida de identidad.")

projects = (ROOT / "assets/js/proyectos.js").read_text(encoding="utf-8")
urls = re.findall(r'url:"([^"]+)"', projects)
if len(urls) != 9:
    errors.append("El catálogo de destinos no contiene exactamente nueve URLs.")
for value in urls:
    parsed = urlsplit(value)
    if parsed.scheme != "https" or not parsed.hostname:
        errors.append("Destino público inseguro: " + value)

rooms = (ROOT / "assets/js/salas.js").read_text(encoding="utf-8")
for marker in ("radioPlayerFallback", "radio-float-fallback", "safeVideoId", "youtube-nocookie.com/embed/", "noopener noreferrer"):
    if marker not in rooms:
        errors.append("Falta protección o respaldo de integración: " + marker)

guard = (ROOT / "assets/js/seguridad-enlaces-428.js").read_text(encoding="utf-8")
for marker in ("isProjectUrl", "noopener", "noreferrer", "https:"):
    if marker not in guard:
        errors.append("Falta control de seguridad: " + marker)

if errors:
    print("\n".join("ERROR: " + item for item in errors))
    sys.exit(1)

print(f"OK: {len(assets.css)} CSS y {len(assets.js)} scripts locales encontrados.")
print("OK: nueve imágenes temáticas distintas, retrato y nueve destinos HTTPS.")
print("OK: reproductor de radio con alternativa, IDs audiovisuales y enlaces externos protegidos.")
for warning in warnings:
    print("AVISO: " + warning)
