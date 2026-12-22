from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, parse_qs
import re
import sys
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
ERRORS = []

class PageAudit(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids, self.duplicates = set(), set()
        self.fragments, self.local_refs = [], []
        self.external_blank, self.missing_alt, self.inline_handlers = [], [], []
        self.scripts, self.styles, self.doors, self.images = [], [], [], []
        self.meta, self.title_count, self.h1_count, self.main_count = {}, 0, 0, 0
        self.lang = None

    def handle_starttag(self, tag, raw_attrs):
        attrs = dict(raw_attrs)
        if tag == "html": self.lang = attrs.get("lang")
        if tag == "title": self.title_count += 1
        if tag == "h1": self.h1_count += 1
        if tag == "main": self.main_count += 1
        if tag == "meta":
            key = attrs.get("name") or attrs.get("property")
            if key: self.meta[key] = attrs.get("content", "")
        ident = attrs.get("id")
        if ident:
            if ident in self.ids: self.duplicates.add(ident)
            self.ids.add(ident)
        if tag == "img":
            if "alt" not in attrs: self.missing_alt.append(attrs.get("src", "(sin src)"))
            self.images.append(attrs.get("src", ""))
        if tag in ("a", "button") and attrs.get("data-room-open"):
            self.doors.append(attrs["data-room-open"])
        for key in attrs:
            if key.lower().startswith("on"): self.inline_handlers.append(f"{tag}[{key}]")
        if tag == "script" and attrs.get("src"): self.scripts.append(attrs)
        if tag == "link" and "stylesheet" in attrs.get("rel", "").lower().split(): self.styles.append(attrs)
        href = attrs.get("href", "")
        if href.startswith("#") and len(href) > 1: self.fragments.append(href[1:])
        for key in ("src", "href", "poster"):
            value = attrs.get(key, "")
            if not value or value.startswith(("data:", "blob:", "javascript:", "#")): continue
            parsed = urlsplit(value)
            if parsed.scheme or parsed.netloc:
                if key == "href" and attrs.get("target") == "_blank":
                    rel = set(attrs.get("rel", "").lower().split())
                    if not {"noopener", "noreferrer"}.issubset(rel): self.external_blank.append(value)
                    if parsed.scheme != "https": self.external_blank.append(value + " (no HTTPS)")
            elif parsed.path:
                self.local_refs.append((tag, key, parsed.path))

def fail(message): ERRORS.append(message)

def read(path):
    try: return path.read_text(encoding="utf-8")
    except Exception as exc:
        fail(f"No se pudo leer {path.relative_to(ROOT)}: {exc}")
        return ""

pages = sorted(ROOT.glob("*.html"))
if not pages: fail("No se encontraron páginas HTML.")
page_data = {}
for file in pages:
    parser = PageAudit()
    parser.feed(read(file))
    page_data[file] = parser
    if not parser.lang: fail(f"Falta lang en {file.name}.")
    if parser.title_count != 1: fail(f"Debe existir un único title en {file.name}.")
    if parser.h1_count < 1: fail(f"Falta un h1 en {file.name}.")
    if parser.main_count < 1: fail(f"Falta main en {file.name}.")
    if parser.duplicates: fail(f"IDs duplicados en {file.name}: {', '.join(sorted(parser.duplicates))}")
    if parser.missing_alt: fail(f"Imágenes sin alt en {file.name}: {', '.join(parser.missing_alt)}")
    if parser.inline_handlers: fail(f"Eventos inline en {file.name}: {', '.join(parser.inline_handlers)}")
    if parser.external_blank: fail(f"Enlaces target=_blank inseguros en {file.name}: {', '.join(parser.external_blank)}")
    for fragment in set(parser.fragments):
        if fragment not in parser.ids: fail(f"Ancla inexistente en {file.name}: #{fragment}")
    for tag, attr, ref in parser.local_refs:
        if not (file.parent / ref).resolve().is_file():
            fail(f"Recurso local inexistente en {file.name} ({tag}.{attr}): {ref}")

index = ROOT / "index.html"
if index.exists():
    html = read(index)
    p = page_data.get(index, PageAudit())
    version = p.meta.get("application-version", "")
    if not version: fail("Falta meta application-version.")
    version_js = read(ROOT / "assets/js/version.js")
    match = re.search(r'const VERSION="([^"]+)"', version_js)
    if not match or match.group(1) != version: fail("La versión HTML y version.js no coincide.")
    readme = read(ROOT / "README.md")
    if f"Versión pública actualizada: {version}" not in readme: fail("README no está sincronizado con la versión pública.")
    if not re.search(r"Versión actualizada\\s*·\\s*" + re.escape(version), html): fail("El pie de página no está sincronizado con la versión pública.")
    if len(p.doors) != 9 or len(set(p.doors)) != 9: fail("La portada debe conservar exactamente nueve puertas únicas.")
    project_js = read(ROOT / "assets/js/proyectos.js")
    names = re.findall(r'\{name:"([^"]+)"', project_js)
    if names != p.doors: fail("Las nueve puertas HTML no coinciden con el catálogo, en orden.")
    project_urls = re.findall(r'url:"([^"]+)"', project_js)
    if len(project_urls) != 9: fail("El catálogo debe declarar nueve destinos públicos.")
    allowed_hosts = {"eliasmartinezcultural-glitch.github.io", "www.youtube.com", "zeno.fm", "www.instagram.com"}
    for url in project_urls:
        parsed = urlsplit(url)
        if parsed.scheme != "https" or parsed.hostname not in allowed_hosts:
            fail("Destino de proyecto no autorizado o no HTTPS: " + url)
    if len(p.images) < 10: fail("La portada debe conservar el retrato y las imágenes de sus nueve universos.")
    world_images = re.findall(r'<img class="initiative-image" src="([^"]+)"', html)
    if len(world_images) != 9 or len(set(world_images)) != 9: fail("Cada universo debe tener una fotografía referencial distinta.")
    for image in world_images:
        parsed_image = urlsplit(image)
        if parsed_image.scheme != "https" or parsed_image.hostname != "images.unsplash.com":
            fail("Fotografía de universo fuera del CDN autorizado: " + image)
    if html.count("unsplash.com/photos/") != 9 or "https://unsplash.com/license" not in html:
        fail("Faltan los nueve créditos y la referencia a la licencia de las fotografías.")
    for key in ("og:title", "og:description", "og:image", "twitter:card", "twitter:image"):
        if not p.meta.get(key): fail("Falta metadato social: " + key)
    if p.meta.get("twitter:card") != "summary_large_image": fail("twitter:card debe ser summary_large_image.")
    if "Rosa Benita Bustos" not in html or 'id="dedicatoria"' not in html: fail("Debe permanecer la dedicatoria a Rosa Benita Bustos.")
    if 'src="assets/img/rosa-benita-bustos.jpg' not in html: fail("Debe conservarse el retrato original.")
    if not re.search(r"Elías Martínez\s*<span>\s*· Fundador\s*</span>", html): fail("Debe conservarse la firma Elías Martínez · Fundador.")
    if "radioPlayerFallback" not in read(ROOT / "assets/js/salas.js"): fail("Falta la salida alternativa del reproductor de radio.")
    if "radio-float-fallback" not in read(ROOT / "assets/js/salas.js"): fail("Falta la salida alternativa del reproductor flotante.")
    if "seguridad-enlaces-428.js" not in html: fail("Falta cargar la capa de seguridad de enlaces.")
    script_paths = [urlsplit(item.get("src", "")).path for item in p.scripts]
    guard_path = "assets/js/seguridad-enlaces-428.js"
    rooms_path = "assets/js/salas.js"
    if guard_path not in script_paths or rooms_path not in script_paths or script_paths.index(guard_path) > script_paths.index(rooms_path):
        fail("La validación de enlaces debe cargarse antes de las salas.")
    for asset in p.scripts + p.styles:
        attr = "src" if asset in p.scripts else "href"
        value = asset.get(attr, "")
        parsed = urlsplit(value)
        if parsed.scheme or parsed.netloc: fail("No se permiten CSS/JS externos en la portada: " + value)
        if "defer" not in asset and attr == "src": fail("Script sin defer: " + value)
        if version and parse_qs(parsed.query).get("v", [None])[0] != version: fail("Caché desincronizada: " + value)
    rooms_js = read(ROOT / "assets/js/salas.js")
    if "roomPhotoCredits" not in rooms_js or "room-photo-credit" not in rooms_js or "room-index" not in rooms_js:
        fail("Las salas deben mostrar su índice de mundo y crédito fotográfico.")
    for name in ("LIBRITO", "OCARINA TV", "OCARINA WILD", "¿SABÍAS QUE?", "CHAÑAR HUB", "CÓDIGO CERO", "YOUTUBE", "RADIO ONLINE", "OCARINA SOCIAL"):
        if name not in rooms_js: fail("Falta una sala configurada: " + name)
    if not (ROOT / "assets/css/experiencia-mundos-500.css").is_file():
        fail("Falta la hoja visual de los nueve mundos.")
    active_stylesheets = [ROOT / urlsplit(item.get("href", "")).path for item in p.styles]
    active_css = "\n".join(read(path) for path in active_stylesheets if path.is_file())
    if "experiencia-mundos-500.css" not in active_css: fail("La hoja visual de los mundos no está cargada.")
    if "https://stream.zeno.fm/amfjjcz4tlgtv" not in read(ROOT / "assets/js/salas.js"): fail("No coincide el stream configurado de Radiando Ando.")
    if "https://zeno.fm/radio/radiando-ando/" not in read(ROOT / "assets/js/salas.js"): fail("Falta el enlace público oficial de Radiando Ando.")
    if "youtube-nocookie.com/embed/" not in read(ROOT / "assets/js/salas.js"): fail("Falta el reproductor de YouTube con dominio de privacidad.")
    if "safeVideoId" not in read(ROOT / "assets/js/salas.js"): fail("Falta la validación de IDs de video.")
    if "noopener" not in read(ROOT / "assets/js/seguridad-enlaces-428.js") or "noreferrer" not in read(ROOT / "assets/js/seguridad-enlaces-428.js"):
        fail("Falta la protección de pestañas externas.")
    if "galeria-dedicatoria-428.css" not in active_css: fail("Falta conectar la capa visual 4.28.")
    if "Rosa Benita Bustos" not in html: fail("Falta el nombre de la dedicatoria permanente.")

# Validar hojas activas y sus recursos relativos.
if index.exists():
    for stylesheet in page_data[index].styles:
        path = ROOT / urlsplit(stylesheet.get("href", "")).path
        if path.is_file():
            content = read(path)
            if content.count("{") != content.count("}"): fail("Llaves CSS desbalanceadas: " + str(path.relative_to(ROOT)))

if ERRORS:
    print("\n".join("ERROR: " + item for item in ERRORS))
    sys.exit(1)
print(f"OK: {len(pages)} páginas, nueve puertas, nueve ilustraciones, retrato y navegación revisados.")
print("OK: versiones, caché, enlaces externos, reproductor de radio y reproductor de YouTube verificados.")
print("OK: recursos locales, metadatos, accesibilidad básica y estructura HTML.")
