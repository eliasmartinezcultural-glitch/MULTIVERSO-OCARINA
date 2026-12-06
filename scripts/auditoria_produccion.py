from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, parse_qs
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
INDEX = ROOT / "index.html"
errors = []
warnings = []

class PortalParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.meta = {}
        self.styles = []
        self.scripts = []
        self.local_refs = []
        self.doors = []
        self.ids = set()
        self.duplicate_ids = set()
        self.external_blank = []
        self.missing_alt = []
        self.inline_handlers = []
        self.title_count = 0
        self.h1_count = 0
        self.main_count = 0
        self.lang = None

    def handle_starttag(self, tag, raw_attrs):
        attrs = dict(raw_attrs)
        if tag == "html":
            self.lang = attrs.get("lang")
        if tag == "title":
            self.title_count += 1
        if tag == "h1":
            self.h1_count += 1
        if tag == "main":
            self.main_count += 1
        if tag == "meta":
            key = attrs.get("name") or attrs.get("property")
            if key:
                self.meta[key] = attrs.get("content", "")
        ident = attrs.get("id")
        if ident:
            if ident in self.ids:
                self.duplicate_ids.add(ident)
            self.ids.add(ident)
        if tag == "img" and "alt" not in attrs:
            self.missing_alt.append(attrs.get("src", "(sin src)"))
        if tag == "button" and attrs.get("data-room-open"):
            self.doors.append(attrs["data-room-open"])
        for key in attrs:
            if key.lower().startswith("on"):
                self.inline_handlers.append(f"{tag}[{key}]")
        if tag == "script" and attrs.get("src"):
            self.scripts.append(attrs)
        if tag == "link" and "stylesheet" in attrs.get("rel", "").lower().split():
            self.styles.append(attrs)
        for key in ("src", "href", "poster"):
            value = attrs.get(key, "")
            if not value or value.startswith(("#", "data:", "blob:", "javascript:")):
                continue
            parsed = urlsplit(value)
            if parsed.scheme or parsed.netloc:
                if key == "href" and attrs.get("target") == "_blank":
                    rel = set(attrs.get("rel", "").lower().split())
                    if not {"noopener", "noreferrer"}.issubset(rel):
                        self.external_blank.append(value)
            elif parsed.path:
                self.local_refs.append((tag, key, parsed.path))
                
def fail(message):
    errors.append(message)

if not INDEX.is_file():
    fail("No existe index.html.")
else:
    html = INDEX.read_text(encoding="utf-8")
    page = PortalParser()
    page.feed(html)

    if not page.lang:
        fail("Falta el atributo lang del documento.")
    if page.title_count != 1:
        fail("Debe existir exactamente un title.")
    if page.h1_count != 1:
        fail("Debe existir exactamente un h1.")
    if page.main_count != 1:
        fail("Debe existir exactamente un main.")
    if page.duplicate_ids:
        fail("Hay identificadores HTML duplicados: " + ", ".join(sorted(page.duplicate_ids)))
    if page.missing_alt:
        fail("Hay imágenes sin atributo alt: " + ", ".join(page.missing_alt))
    if page.inline_handlers:
        fail("Se encontraron eventos inline; usar addEventListener: " + ", ".join(page.inline_handlers))
    if page.external_blank:
        fail("Hay enlaces externos sin noopener/noreferrer: " + ", ".join(page.external_blank))

    version = page.meta.get("application-version", "")
    if not version:
        fail("Falta meta application-version.")
    if len(page.doors) != 9 or len(set(page.doors)) != 9:
        fail("La portada debe conservar exactamente nueve puertas únicas.")

    expected_order = [
        "assets/js/version.js",
        "assets/js/proyectos.js",
        "assets/js/salas.js",
        "assets/js/regalos-contenido-730.js",
        "assets/js/regalos-314.js",
    ]
    script_paths = [urlsplit(item.get("src", "")).path for item in page.scripts]
    for required in expected_order:
        if required not in script_paths:
            fail("Falta el script requerido: " + required)
    positions = [script_paths.index(item) for item in expected_order if item in script_paths]
    if positions != sorted(positions):
        fail("El orden de carga de los scripts críticos es incorrecto.")
    if len(script_paths) != len(set(script_paths)):
        fail("Hay scripts cargados más de una vez.")

    for script in page.scripts:
        src = script.get("src", "")
        parsed = urlsplit(src)
        if parsed.scheme or parsed.netloc:
            fail("No se permiten scripts externos en la portada: " + src)
        if "defer" not in script:
            fail("El script debe usar defer para no bloquear el HTML: " + src)
        if version and parse_qs(parsed.query).get("v", [None])[0] != version:
            fail("Versión de caché desincronizada en script: " + src)

    for stylesheet in page.styles:
        href = stylesheet.get("href", "")
        parsed = urlsplit(href)
        if parsed.scheme or parsed.netloc:
            fail("La hoja de estilo debe servirse localmente: " + href)
        if version and parse_qs(parsed.query).get("v", [None])[0] != version:
            fail("Versión de caché desincronizada en CSS: " + href)

    for tag, attr, path in page.local_refs:
        if not (ROOT / path).is_file():
            fail(f"Recurso local inexistente ({tag}.{attr}): {path}")

    if not page.meta.get("og:title") or not page.meta.get("og:description"):
        fail("Faltan metadatos Open Graph esenciales.")
    if not page.meta.get("twitter:card") == "summary_large_image":
        fail("La tarjeta social debe usar summary_large_image.")
    if "id=\"dedicatoria\"" not in html or "Rosa Benita Bustos" not in html:
        fail("La dedicatoria permanente a Rosa Benita Bustos debe conservarse.")
    if 'src="assets/img/rosa-benita-bustos.jpg' not in html:
        fail("Debe conservarse el retrato original de la dedicatoria.")

    project_file = ROOT / "assets/js/proyectos.js"
    room_file = ROOT / "assets/js/salas.js"
    gifts_file = ROOT / "assets/js/regalos-314.js"
    version_file = ROOT / "assets/js/version.js"
    for required in (project_file, room_file, gifts_file, version_file):
        if not required.is_file():
            fail("Falta archivo funcional requerido: " + str(required.relative_to(ROOT)))

    if project_file.is_file():
        projects = project_file.read_text(encoding="utf-8")
        names = re.findall(r'\{name:"([^"]+)"', projects)
        if names != page.doors:
            fail("Las nueve puertas de HTML no coinciden, en orden, con el catálogo de proyectos.")

    if room_file.is_file():
        rooms = room_file.read_text(encoding="utf-8")
        for marker, description in (
            ("showModal()", "apertura accesible de salas"),
            ("history.back()", "navegación atrás"),
            ("restoreRoomFocus()", "devolución del foco al cerrar"),
            ("youtube-nocookie.com/embed/", "reproducción de videos"),
            ("ensurePersistentRadio()", "reproductor persistente"),
            ("data-video-id", "selector audiovisual"),
        ):
            if marker not in rooms:
                fail("Falta la integración de " + description + ".")

    if gifts_file.is_file():
        gifts = gifts_file.read_text(encoding="utf-8")
        if len(re.findall(r'name:"', gifts)) != 6:
            fail("La colección debe conservar exactamente seis regalos.")
        for marker in ("giftPreviewDialog", "data-gift-preview", "data-gift-download", "createObjectURL"):
            if marker not in gifts:
                fail("Falta la función de regalos: " + marker)

    linked_css = [ROOT / urlsplit(item.get("href", "")).path for item in page.styles]
    if not any(path.is_file() and "prefers-reduced-motion:reduce" in path.read_text(encoding="utf-8").replace(" ", "") for path in linked_css):
        fail("Falta una regla de movimiento reducido en las hojas de estilo activas.")

    if len(page.styles) > 10:
        warnings.append(f"La portada carga {len(page.styles)} hojas CSS; evaluar consolidación después de pruebas visuales.")

    if errors:
        print("\n".join("ERROR: " + item for item in errors))
        if warnings:
            print("\n".join("AVISO: " + item for item in warnings))
        sys.exit(1)

    print("OK: estructura semántica, recursos locales y caché sincronizados.")
    print("OK: nueve puertas alineadas con el catálogo y las salas integradas.")
    print("OK: navegación, foco, radio, video, regalos y dedicatoria protegidos.")
    print(f"OK: {len(page.scripts)} scripts diferidos y {len(page.styles)} hojas CSS verificadas.")
    for warning in warnings:
        print("AVISO: " + warning)
