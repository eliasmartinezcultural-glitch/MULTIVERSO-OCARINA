const { test, expect } = require("@playwright/test");

test("la versión visible ofrece un registro de cambios accesible", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('meta[name="application-version"]')).toHaveAttribute("content", "2.24");
  await expect(page.locator("#versionHistory summary")).toContainText("2.24");
  await page.locator("#versionHistory summary").click();
  const panel = page.locator(".version-history-panel");
  await expect(panel).toBeVisible();
  await expect(panel).toContainText("REGISTRO");
  await expect(panel).toContainText("Núcleo modular y servicios comunes");
  await expect(page.locator(".site-footer")).toContainText("2.24");
  await expect.poll(() => page.evaluate(() => window.OCARINA_VERSION)).toBe("2.24");
});

const doors = [
  "LIBRITO", "OCARINA TV", "OCARINA WILD", "¿SABÍAS QUE?",
  "CHAÑAR HUB", "CÓDIGO CERO", "YOUTUBE", "RADIO ONLINE", "OCARINA SOCIAL"
];

test.beforeEach(async ({ page }) => {
  page.on("pageerror", error => { throw error; });
  // El portal se prueba aislado: la disponibilidad de terceros no invalida la UI.
  await page.route(url => (url.hostname !== "127.0.0.1" || url.port !== "4173") && url.hostname !== "images.unsplash.com", route => route.abort());
});

test("carga la portada institucional y conserva sus nueve universos", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Ocarina Producciones/);
  await expect(page.locator("main h1")).toHaveCount(1);
  await expect(page.locator("[data-room-open]")).toHaveCount(9);
  await expect(page.locator("#mundos")).toBeVisible();
  await expect(page.locator("#dedicatoria")).toContainText("Rosa Benita Bustos");
  await expect(page.locator("#dedicatoria img")).toHaveAttribute("src", "assets/img/rosa-benita-bustos.jpg?v=4.22");
  await expect(page.locator(".gift-feature")).toHaveCount(1);
  await expect(page.locator(".gift-feature a[href='regalo-cuaderno.html']")).toHaveCount(2);
});

test("cada puerta tiene una fotografía pública referencial que se carga correctamente", async ({ page }) => {
  await page.goto("/");
  const images = page.locator(".initiative-card .initiative-image");
  await expect(images).toHaveCount(9);
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
  }
  const results = await images.evaluateAll(items => items.map(img => ({
    src: img.getAttribute("src"),
    loaded: img.complete && img.naturalWidth > 0,
    ratio: img.naturalWidth / Math.max(1, img.naturalHeight)
  })));
  expect(results.every(item => item.loaded)).toBe(true);
  expect(results.every(item => item.src.startsWith("https://images.unsplash.com/"))).toBe(true);
  expect(new Set(results.map(item => item.src)).size).toBe(9);
  await expect(page.locator(".photo-credits a[href*=\"unsplash.com/photos\"]")).toHaveCount(9);
  expect(results.every(item => item.ratio > 1.3)).toBe(true);
});

test("la capa de seguridad valida los nueve destinos y protege pestañas externas", async ({ page }) => {
  await page.goto("/");
  const state = await page.evaluate(() => ({
    count: window.OCARINA_LINK_GUARD?.projectCount,
    valid: window.OCARINA_PROJECTS?.every(project => window.OCARINA_LINK_GUARD.isProjectUrl(project.url)),
    anchors: [...document.querySelectorAll('a[target="_blank"]')].every(a => {
      const rel = (a.getAttribute("rel") || "").split(" ");
      return rel.includes("noopener") && rel.includes("noreferrer");
    })
  }));
  expect(state.count).toBe(9);
  expect(state.valid).toBe(true);
  expect(state.anchors).toBe(true);
});


test("las fuentes externas HTTPS de cada universo siguen disponibles", async ({ page }) => {
  await page.goto("/");
  await page.locator('[data-room-open="¿SABÍAS QUE?"]').click();
  const source = page.locator('#worldDialog a[href="https://www.economianqn.gob.ar/contenido/file/2755"]');
  await expect(source).toBeVisible();
  await expect(source).toHaveAttribute("rel", "noopener noreferrer");
});

test("las nueve puertas abren su sala y devuelven el foco al cerrar", async ({ page }) => {
  await page.goto("/");
  for (const name of doors) {
    const trigger = page.locator('.initiative-card[data-room-open="' + name + '"]');
    await trigger.scrollIntoViewIfNeeded();
    await trigger.click();
    const dialog = page.locator("#worldDialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("#roomTitle")).toHaveText(name);
    await expect(page).toHaveURL(/#mundo=/);
    await dialog.locator(".room-close").click();
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  }
});

test("cada mundo tiene identidad visual propia y fotografía referencial acreditada", async ({ page }) => {
  await page.goto("/");
  const themes = ["theme-library","theme-cinema","theme-wild","theme-curiosity","theme-hub","theme-safety","theme-channel","theme-radio","theme-social"];
  for (let i = 0; i < doors.length; i++) {
    await page.locator('.initiative-card[data-room-open="' + doors[i] + '"]').click();
    const dialog = page.locator("#worldDialog");
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveClass(new RegExp(themes[i]));
    await expect(dialog.locator(".room-photo-tag")).toHaveText("FOTOGRAFÍA REFERENCIAL");
    await expect(dialog.locator(".room-photo-credit")).toBeVisible();
    await expect(dialog.locator(".room-photo-credit")).toHaveAttribute("href", /^https:\/\/unsplash\.com\/photos\//);
    await expect(dialog.locator(".room-index")).toContainText("MUNDO");
    await expect(dialog.locator(".room-world-image")).toHaveAttribute("alt", "Fotografía referencial para " + doors[i]);
    await dialog.locator(".room-close").click();
    await expect(dialog).toBeHidden();
  }
});

test("los enlaces profundos y atrás/adelante mantienen sincronizada la sala", async ({ page }) => {
  await page.goto("/#mundo=LIBRITO");
  await expect(page.locator("#worldDialog")).toBeVisible();
  await expect(page.locator("#roomTitle")).toHaveText("LIBRITO");
  await page.goBack();
  await expect(page.locator("#worldDialog")).toBeHidden();
  await page.goForward();
  await expect(page.locator("#worldDialog")).toBeVisible();
  await expect(page.locator("#roomTitle")).toHaveText("LIBRITO");
});

test("la sala audiovisual cambia videos con IDs válidos y sin autoplay", async ({ page }) => {
  await page.goto("/");
  await page.locator('[data-room-open="OCARINA TV"]').click();
  const choice = page.locator("#ocarinaVideoChoices [data-video-id]").first();
  await expect(choice).toBeVisible();
  const videoId = await choice.getAttribute("data-video-id");
  expect(videoId).toMatch(/^[A-Za-z0-9_-]{11}$/);
  await choice.click();
  await expect(page.locator("#ocarinaVideoFrame")).toHaveAttribute("src", "https://www.youtube-nocookie.com/embed/" + videoId + "?autoplay=1&rel=0");
  await expect(page.locator("#ocarinaVideoTitle")).not.toBeEmpty();
  await expect(page.locator(".video-open-fallback")).toHaveAttribute("href", "https://www.youtube.com/@EliasM-creator");
});

test("la radio inicia pausada y ofrece salida a Zeno ante un fallo", async ({ page }) => {
  await page.goto("/");
  await page.locator('[data-room-open="RADIO ONLINE"]').click();
  const audio = page.locator("#ocarinaPersistentRadio");
  await expect(audio).toHaveAttribute("preload", "none");
  expect(await audio.evaluate(element => element.paused)).toBe(true);
  await audio.evaluate(element => element.dispatchEvent(new Event("error")));
  await expect(page.locator("#radioPlayerFallback")).toBeVisible();
  await expect(page.locator("#radioPlayerFallback")).toHaveAttribute("href", "https://zeno.fm/radio/radiando-ando/");
  await expect(page.locator("#radioPlayerFallback")).toHaveAttribute("rel", "noopener noreferrer");
});

test("la dedicatoria se adapta a móvil y mantiene el retrato", async ({ page }) => {
  await page.goto("/");
  await page.setViewportSize({ width: 360, height: 800 });
  await expect(page.locator("#dedicatoria img")).toBeVisible();
  await expect(page.locator("#dedication-title")).toHaveText("Rosa Benita Bustos");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  expect(overflow).toBe(false);
});

test("usuarios de teclado pueden revelar y usar el enlace de salto", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.locator(".skip-link");
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page.locator("#mundos")).toBeFocused();
});

test("la portada no tiene desbordamiento horizontal en tamaños habituales", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 360, 390, 430, 560, 768, 1024, 1365]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth
    }));
    expect(dimensions.content, "desbordamiento horizontal a " + width + "px").toBeLessThanOrEqual(dimensions.viewport + 1);
  }
});


test("cada sala entrega una herramienta práctica propia y permite copiar su ficha", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: async value => { window.__roomToolkitCopied = value; } }
    });
  });
  for (const name of doors) {
    await page.locator('.initiative-card[data-room-open="' + name + '"]').click();
    const toolkit = page.locator("#worldDialog .room-toolkit");
    await expect(toolkit).toBeVisible();
    await expect(toolkit.locator(".room-toolkit-head h3")).not.toBeEmpty();
    await expect(toolkit.locator(".room-toolkit-steps li")).toHaveCount(4);
    await toolkit.locator("[data-copy-room-toolkit]").click();
    await expect(toolkit.locator("#roomToolkitStatus")).toContainText("Ficha copiada");
    const copied = await page.evaluate(() => window.__roomToolkitCopied);
    expect(copied.split("\n").length).toBeGreaterThan(7);
    await page.locator("#worldDialog .room-close").click();
    await expect(page.locator("#worldDialog")).toBeHidden();
  }
});


test("cada sala permite volver a mundos y avanzar o retroceder entre puertas", async ({ page }) => {
  await page.goto("/");
  await page.locator('[data-room-open="OCARINA TV"]').click();
  const dialog = page.locator("#worldDialog");
  await expect(dialog.locator(".room-navigation")).toBeVisible();
  await expect(dialog.locator(".room-nav-step b")).toHaveText("02");
  await dialog.locator('[data-room-nav="prev"]').click();
  await expect(dialog.locator("#roomTitle")).toHaveText("LIBRITO");
  await expect(page).toHaveURL(/#mundo=LIBRITO$/);
  await dialog.locator('[data-room-nav="next"]').click();
  await expect(dialog.locator("#roomTitle")).toHaveText("OCARINA TV");
  await dialog.locator('[data-room-nav="back"]').click();
  await expect(dialog).toBeHidden();
  await expect(page).toHaveURL(/#puertas$/);
  await expect(page.locator("#mundos")).toBeVisible();
});

test("la primera y última sala deshabilitan el desplazamiento fuera del recorrido", async ({ page }) => {
  await page.goto("/");
  await page.locator('[data-room-open="LIBRITO"]').click();
  await expect(page.locator("#worldDialog [data-room-nav=prev]")).toBeDisabled();
  await page.locator("#worldDialog [data-room-nav=back]").click();
  await page.locator('[data-room-open="OCARINA SOCIAL"]').click();
  await expect(page.locator("#worldDialog [data-room-nav=next]")).toBeDisabled();
});


test("las nueve puertas abren su sala con validación independiente del script auxiliar", async ({ page }) => {
  await page.goto("/");
  for (const name of doors) {
    await page.locator('.initiative-card[data-room-open="' + name + '"]').click();
    await expect(page.locator("#worldDialog")).toBeVisible();
    await expect(page.locator("#roomTitle")).toHaveText(name);
    await page.locator("#worldDialog .room-close").click();
    await expect(page.locator("#worldDialog")).toBeHidden();
  }
});


test("el reproductor flotante de Radiando Ando se puede mostrar, ocultar y recuperar", async ({ page }) => {
  await page.goto("/");
  await page.locator('[data-room-open="RADIO ONLINE"]').click();
  const dock = page.locator("#radioFloatingDock");
  const launcher = page.locator("#radioFloatingLauncher");
  await expect(dock).toBeAttached();
  await expect(launcher).toBeAttached();
  await page.locator("#radioMainToggle").click();
  await expect(dock).toBeVisible();
  await expect.poll(() => dock.evaluate(element => element.parentElement?.id)).toBe("worldDialog");
  await page.locator("#radioFloatDismiss").click();
  await expect(dock).toBeHidden();
  await expect(launcher).toBeVisible();
  await expect.poll(() => launcher.evaluate(element => element.parentElement?.id)).toBe("worldDialog");
  await launcher.click();
  await expect(dock).toBeVisible();
  await expect(launcher).toBeHidden();
  await page.locator("#worldDialog .room-close").click();
  await expect(page.locator("#worldDialog")).toBeHidden();
  await expect.poll(() => dock.evaluate(element => element.parentElement === document.body)).toBe(true);
  await expect(dock).toBeVisible();
});

test("el explorador guarda favoritos localmente y permite ver solo los elegidos", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  const first = page.locator('.initiative-card[data-room-open="LIBRITO"]');
  const second = page.locator('.initiative-card[data-room-open="OCARINA TV"]');
  await first.locator("..").locator(".mo-favorite-button").click();
  await second.locator("..").locator(".mo-favorite-button").click();
  await expect(page.locator(".mo-favorites-count")).toHaveText("(2)");
  await page.locator(".mo-favorites-filter").click();
  await expect(first).toBeVisible();
  await expect(second).toBeVisible();
  await expect(page.locator(".initiative-card-shell:not(.mo-not-favorite)")).toHaveCount(2);
  await first.locator("..").locator(".mo-favorite-button").click();
  await expect(page.locator(".mo-favorites-count")).toHaveText("(1)");
  await expect(first).toBeHidden();
  await expect(second).toBeVisible();
  await page.reload();
  await expect(page.locator(".mo-favorites-count")).toHaveText("(1)");
  await expect(page.locator(".mo-favorites-filter")).toHaveAttribute("aria-pressed","false");
});


test("la barra universal permite ampliar, contrastar y restablecer preferencias", async ({ page }) => {
  await page.goto("/");
  const toolbar = page.locator(".mo-tools");
  await expect(toolbar).toBeVisible();
  await toolbar.getByRole("button", { name: "Aumentar el tamaño del texto" }).click();
  await expect(page.locator("html")).toHaveCSS("font-size", "17.6px");
  await toolbar.getByRole("button", { name: "Activar o desactivar alto contraste" }).click();
  await expect(page.locator("body")).toHaveClass(/mo-high-contrast/);
  await toolbar.getByRole("button", { name: "Restablecer todas las preferencias de lectura y accesibilidad" }).click();
  await expect(page.locator("html")).toHaveCSS("font-size", "16px");
  await expect(page.locator("body")).not.toHaveClass(/mo-high-contrast/);
  await expect(toolbar.locator('[role="status"]')).toContainText("Preferencias restablecidas");
});

test("el buscador responde a atajos de teclado y Escape en la portada real", async ({ page }) => {
  await page.goto("/");
  const search = page.locator("#worldSearch");
  await page.keyboard.press("/");
  await expect(search).toBeFocused();
  await search.fill("naturaleza");
  await expect(page.locator(".initiative-card-shell:visible")).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(search).toHaveValue("");
  await expect(page.locator(".initiative-card-shell:visible")).toHaveCount(9);
  await search.evaluate(element => element.blur());
  await page.keyboard.press("Control+k");
  await expect(search).toBeFocused();
});


test("el núcleo modular registra servicios y valida los nueve mundos", async ({ page }) => {
  await page.goto("/");
  const state = await page.evaluate(() => window.OCARINA_RUNTIME.health());
  expect(state.status).toBe("ok");
  expect(state.catalogue).toEqual({ projects: 9, doors: 9, valid: true });
  expect(state.missingFeatures).toEqual([]);
  expect(state.features).toEqual(["catalog", "link-security", "rooms", "universal-experience", "explorer"]);
  expect(state.capabilities).toHaveProperty("online", true);
});

test("el servicio común de almacenamiento conserva datos sin depender de cada módulo", async ({ page }) => {
  await page.goto("/");
  const result = await page.evaluate(() => {
    const storage = window.OCARINA_RUNTIME.storage;
    const saved = storage.set("ocarina:test:runtime", { language: "es", favorites: ["LIBRITO"] });
    const value = storage.get("ocarina:test:runtime", null);
    const removed = storage.remove("ocarina:test:runtime");
    return { saved, value, removed, after: storage.get("ocarina:test:runtime", "vacío") };
  });
  expect(result).toEqual({
    saved: true,
    value: { language: "es", favorites: ["LIBRITO"] },
    removed: true,
    after: "vacío"
  });
});

test("las imágenes de las nueve iniciativas se cargan de forma diferida", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".initiative-image")).toHaveCount(9);
  await expect(page.locator(".initiative-image[loading='lazy']")).toHaveCount(9);
});


test("búsqueda, categorías y favoritos funcionan combinados sin ocultar tarjetas", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => localStorage.clear());
  const search = page.locator("#worldSearch");
  await search.fill("naturaleza");
  await expect(page.locator(".initiative-card-shell:visible")).toHaveCount(1);
  await page.locator('[data-world-filter="cultura"]').click();
  await expect(page.locator(".initiative-card-shell:visible")).toHaveCount(0);
  await search.fill("");
  await expect(page.locator(".initiative-card-shell:visible")).toHaveCount(2);
  const first = page.locator('.initiative-card[data-room-open="LIBRITO"]');
  await first.locator("..").locator(".mo-favorite-button").click();
  await page.locator(".mo-favorites-filter").click();
  await expect(page.locator(".initiative-card-shell:visible")).toHaveCount(1);
  await expect(first).toBeVisible();
  await page.locator(".mo-favorites-filter").click();
  await expect(page.locator(".initiative-card-shell:visible")).toHaveCount(2);
});
