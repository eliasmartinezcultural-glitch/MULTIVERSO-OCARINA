from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import re
import sys

ROOT = Path(".").resolve()
errors = []

class Audit(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids, self.duplicates, self.fragments = set(), set(), []
        self.refs, self.external_blank, self.missing_alt = [], [], []
        self.lang = None
        self.title_count = self.h1_count = self.main_count = 0
        self.meta = {}
    def handle_starttag(self, tag, raw_attrs):
        a = dict(raw_attrs)
        if tag == "html": self.lang = a.get("lang")
        if tag == "title": self.title_count += 1
        if tag == "h1": self.h1_count += 1
        if tag == "main": self.main_count += 1
        if tag == "meta":
            key = a.get("property") or a.get("name")
            if key: self.meta[key] = a.get("content", "")
        if tag == "img" and "alt" not in a: self.missing_alt.append(a.get("src", "(sin src)"))
        ident = a.get("id")
        if ident:
            if ident in self.ids: self.duplicates.add(ident)
            self.ids.add(ident)
        href = a.get("href", "")
        if href.startswith("#") and len(href) > 1: self.fragments.append(href[1:])
        for key in ("src", "href", "poster"):
            value = a.get(key, "")
            if not value or value.startswith(("data:", "blob:", "javascript:", "#")): continue
            parsed = urlsplit(value)
            if parsed.scheme or parsed.netloc:
                if key == "href" and a.get("target") == "_blank":
                    rel = set(a.get("rel", "").lower().split())
                    if not {"noopener", "noreferrer"}.issubset(rel): self.external_blank.append(value)
            elif parsed.path: self.refs.append((tag, key, parsed.path))

pages = sorted(ROOT.rglob("*.html"))
if not pages: errors.append("No se encontraron páginas HTML.")
for page in pages:
    p = Audit()
    try: p.feed(page.read_text(encoding="utf-8"))
    except Exception as exc:
        errors.append(f"No se pudo leer {page.relative_to(ROOT)}: {exc}"); continue
    if not p.lang: errors.append(f"Falta lang en {page.relative_to(ROOT)}.")
    if p.title_count != 1: errors.append(f"Debe existir un único title en {page.relative_to(ROOT)}.")
    if p.h1_count != 1: errors.append(f"Debe existir un único h1 en {page.relative_to(ROOT)}.")
    if p.main_count < 1: errors.append(f"Falta main en {page.relative_to(ROOT)}.")
    for image in p.missing_alt: errors.append(f"Imagen sin alt en {page.relative_to(ROOT)}: {image}")
    for ident in p.duplicates: errors.append(f"ID duplicado en {page.relative_to(ROOT)}: {ident}")
    for fragment in set(p.fragments):
        if fragment not in p.ids: errors.append(f"Ancla inexistente en {page.relative_to(ROOT)}: #{fragment}")
    for tag, attr, value in p.refs:
        if not ((page.parent / value).resolve().is_file()):
            errors.append(f"Recurso local inexistente en {page.relative_to(ROOT)} ({tag}.{attr}): {value}")
    for value in p.external_blank:
        errors.append(f"Enlace externo sin noopener noreferrer en {page.relative_to(ROOT)}: {value}")

for css in sorted(ROOT.rglob("*.css")):
    content = css.read_text(encoding="utf-8")
    for match in re.finditer(r"url\(\s*(['\"]?)(.*?)\1\s*\)", content, re.I):
        value = match.group(2).strip()
        if not value or value.startswith(("data:", "blob:", "#")): continue
        parsed = urlsplit(value)
        if parsed.scheme or parsed.netloc: continue
        if parsed.path and not (css.parent / parsed.path).resolve().is_file():
            errors.append(f"Recurso CSS inexistente en {css.relative_to(ROOT)}: {value}")

index = ROOT / "index.html"
if index.exists():
    html = index.read_text(encoding="utf-8")
    p = Audit(); p.feed(html)
    for key in ("og:title", "og:description", "og:image", "twitter:card", "twitter:image"):
        if not p.meta.get(key): errors.append(f"Falta metadato social: {key}")
    if p.meta.get("twitter:card") != "summary_large_image": errors.append("twitter:card debe ser summary_large_image.")
    if "rosa-benita-bustos.jpg" in p.meta.get("og:image", ""): errors.append("La dedicatoria no debe utilizarse como imagen institucional para redes.")
    if not p.meta.get("og:image:alt"): errors.append("La imagen social debe tener descripción alternativa.")
    if not any("MULTIVERSO-OCARINA" in x for x in re.findall(r'href="(https://wa\.me/[^"]+)"', html)):
        errors.append("Falta enlace para compartir el portal por WhatsApp.")
    if 'id="dedicatoria"' not in html or not re.search(r"Elías Martínez\s*<span>\s*· Fundador\s*</span>", html):
        errors.append("La dedicatoria y su firma deben permanecer.")
    if "Rosa Benita Bustos" not in html: errors.append("Falta la dedicatoria a Rosa Benita Bustos.")
    if 'src="assets/img/rosa-benita-bustos.jpg' not in html: errors.append("La dedicatoria debe conservar su retrato original.")
    if re.search(r'data-mode-(?:panel|choice)|modo-selector|mode-selector|planetarium|astronaut|adventurer|librarian', html, re.I):
        errors.append("La página no debe incluir modos de visualización ni planetario.")
    if html.count('data-room-open="') != 9: errors.append("Deben existir nueve accesos de proyecto en la portada.")
    for asset in ("assets/css/institucional-670.css", "assets/css/institucional-680.css", "assets/css/institucional-690.css", "assets/css/institucional-700.css", "assets/js/experiencia-710.js", "assets/css/salas.css", "assets/js/proyectos.js", "assets/js/salas.js", "assets/js/regalos-contenido-730.js", "assets/css/conexiones-730.css", "assets/css/orden-simple-314.css", "assets/css/regalos-314.css", "assets/js/regalos-314.js"):
        if asset not in html: errors.append(f"Falta conectar el recurso requerido: {asset}")
        if not (ROOT / asset).is_file(): errors.append(f"No existe el recurso requerido: {asset}")
    if html.count('data-gift-section') != 1 or 'regalos-314.js' not in html or 'regalos-314.css' not in html:
        errors.append("Debe existir una única colección de regalos conectada a su nuevo sistema visual y funcional.")
    if not re.search(r"(?:sin registro|no necesitás registrarte)", html.lower()): errors.append("Los regalitos deben aclarar que no requieren registro.")
    vm = re.search(r'name="application-version"\s+content="([^"]+)"', html)
    vs = (ROOT / "assets/js/version.js").read_text(encoding="utf-8")
    vjs = re.search(r'const VERSION="([^"]+)"', vs)
    if not vm or not vjs or vm.group(1) != vjs.group(1): errors.append("La versión de HTML y JavaScript debe coincidir.")
    if vm and vm.group(1) != "4.16": errors.append("La identidad institucional debe declarar la versión 4.16.")
    if "ocarina-home-mark" not in html or "assets/img/ocarina-producciones.svg" not in html: errors.append("La portada debe mostrar el logotipo oficial de Ocarina Producciones.")
    if "\\n" in html: errors.append("Hay un salto de línea escapado como texto en el documento.")
    order = ['class="institutional-hero ocarina-home"', 'id="iniciativas"', 'id="regalitos"', 'id="dedicatoria"']
    positions = [html.find(item) for item in order]
    if any(pos < 0 for pos in positions) or positions != sorted(positions):
        errors.append("El recorrido principal debe ser introducción, nueve iniciativas, regalos y dedicatoria.")
    nav_block = re.search(r'<nav class="main-nav"[^>]*>(.*?)</nav>', html, re.S)
    nav_html = nav_block.group(1) if nav_block else ""
    nav_order = ['href="#iniciativas"', 'href="#regalitos"']
    nav_positions = [nav_html.find(item) for item in nav_order]
    if not nav_block or any(pos < 0 for pos in nav_positions) or nav_positions != sorted(nav_positions):
        errors.append("La navegación debe respetar el mismo orden que el recorrido principal.")
    if "assets/css/direccion-arte-415.css" not in html or "assets/js/direccion-arte-415.js" not in html: errors.append("Falta conectar la dirección editorial 4.15.")
    if html.count("institucional-670.css") != 1 or html.count("institucional-680.css") != 1 or html.count("institucional-690.css") != 1: errors.append("La base y la capa editorial deben cargarse una sola vez.")
    if "youtube.com/@EliasM-creator" not in html or "zeno.fm/radio/radiando-ando/" not in html or "wa.me/" not in html: errors.append("El pie de página debe incluir YouTube, Radiando Ando y compartir por WhatsApp.")
    if "Seis piezas gráficas originales" not in html or "archivo audiovisual" not in html: errors.append("La colección debe explicar su vínculo con el archivo audiovisual público.")
    social_js = (ROOT / "assets/js/salas.js").read_text(encoding="utf-8")
    for term in ("Cosechas Chañarenses", "50 años · Escuela 273", "Colonia japonesa", "INSTAGRAM_URL", "FACEBOOK_URL", "YT_CHANNEL", "Radiando Ando"):
        if term not in social_js: errors.append("Falta contenido o enlace de integración: " + term)
    gift_js = (ROOT / "assets/js/regalos-314.js").read_text(encoding="utf-8")
    gift_data = (ROOT / "assets/js/regalos-contenido-730.js").read_text(encoding="utf-8")
    for term in ("Cosechas Chañarenses", "50 AÑOS · ESCUELA 273", "COLONIA JAPONESA · HISTORIA LOCAL"):
        if term.lower() not in gift_data.lower(): errors.append("Falta destino QR de regalito: " + term)
    if "qrPath" not in gift_js or "OCARINA_GIFT_CONTENT" not in gift_js: errors.append("Los regalitos deben incorporar sus códigos QR disponibles.")
    if not re.search(r'<a class="skip-link" href="#iniciativas">', html): errors.append("Debe existir un acceso directo a las iniciativas.")
    if not re.search(r'<section[^>]*id="iniciativas"[^>]*tabindex="-1"', html): errors.append("El destino del salto a iniciativas debe poder recibir foco.")
    skip_css = (ROOT / "assets/css/institucional-710.css").read_text(encoding="utf-8")
    if ".skip-link:focus-visible" not in skip_css or "opacity:0" not in skip_css or "pointer-events:none" not in skip_css or "visibility:hidden" in skip_css: errors.append("El enlace de salto debe quedar visualmente oculto, pero seguir siendo accesible mediante teclado.")

projects = (ROOT / "assets/js/proyectos.js").read_text(encoding="utf-8")
expected = ["LIBRITO", "OCARINA TV", "OCARINA WILD", "¿SABÍAS QUE?", "CHAÑAR HUB", "CÓDIGO CERO", "YOUTUBE", "RADIO ONLINE", "OCARINA SOCIAL"]
found = re.findall(r'\{name:"([^"]+)"', projects)
if found != expected: errors.append("El catálogo de iniciativas debe conservar sus nueve identidades.")
if len(found) != len(set(found)): errors.append("Hay nombres duplicados en el catálogo.")

gifts = (ROOT / "assets/js/regalos-314.js").read_text(encoding="utf-8")
for gift in ('name:"Cosechas Chañarenses"', 'name:"50 años · Escuela 273"', 'name:"Colonia japonesa"', 'name:"Feria Franca · Productores"', 'name:"Puesto Chañar · Taller de chacinados"', 'name:"Festival de la Ñuke Mapu"', "createObjectURL", "data:image/svg+xml", "giftPreviewDialog", "data-gift-preview", "c.toBlob"):
    if gift not in gifts: errors.append(f"Falta función o pieza de la colección de regalos: {gift}")
if "data-mode-panel" in gifts: errors.append("El sistema de regalitos no debe depender de modos de visualización.")
if len(re.findall(r'name:"', gifts)) != 6: errors.append("La colección debe contener exactamente seis regalos.")

if errors:
    print("\n".join("ERROR: " + item for item in errors)); sys.exit(1)
print(f"OK: {len(pages)} páginas HTML, recursos locales, metadatos, navegación, accesibilidad y catálogo revisados.")
print("OK: identidad institucional única, nueve iniciativas equivalentes, regalitos y dedicatoria permanente.")
