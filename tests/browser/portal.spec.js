const { test, expect } = require("@playwright/test");

const doors = [
  "LIBRITO",
  "OCARINA TV",
  "OCARINA WILD",
  "¿SABÍAS QUE?",
  "CHAÑAR HUB",
  "CÓDIGO CERO",
  "YOUTUBE",
  "RADIO ONLINE",
  "OCARINA SOCIAL"
];

test.beforeEach(async ({ page }) => {
  page.on("pageerror", error => {
    throw error;
  });
  // The suite validates the portal shell and its behavior, not availability
  // or policies of third-party platforms.
  await page.route(/^https?:\/\/(?!127\.0\.0\.1:4173).*/, route => route.abort());
});

test("loads the institutional portal and preserves its nine doors", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Ocarina Producciones/);
  await expect(page.locator("main h1")).toHaveCount(1);
  await expect(page.locator("[data-room-open]")).toHaveCount(9);
  await expect(page.locator("#dedicatoria")).toContainText("Rosa Benita Bustos");
  await expect(page.locator("#dedicatoria img")).toHaveAttribute("src", /rosa-benita-bustos\.jpg/);
  await expect(page.locator(".gift-card")).toHaveCount(6);
});

test("all nine doors open the correct room and return keyboard focus", async ({ page }) => {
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

test("deep links and browser back/forward keep room state synchronized", async ({ page }) => {
  await page.goto("/#mundo=LIBRITO");
  await expect(page.locator("#worldDialog")).toBeVisible();
  await expect(page.locator("#roomTitle")).toHaveText("LIBRITO");
  await page.goBack();
  await expect(page.locator("#worldDialog")).toBeHidden();
  await page.goForward();
  await expect(page.locator("#worldDialog")).toBeVisible();
  await expect(page.locator("#roomTitle")).toHaveText("LIBRITO");
});

test("the audiovisual room changes the selected video without autoplaying audio", async ({ page }) => {
  await page.goto("/");
  await page.locator('[data-room-open="OCARINA TV"]').click();
  const choice = page.locator("#ocarinaVideoChoices [data-video-id]").first();
  await expect(choice).toBeVisible();
  const videoId = await choice.getAttribute("data-video-id");
  await choice.click();
  await expect(page.locator("#ocarinaVideoFrame")).toHaveAttribute("src", new RegExp("youtube-nocookie\\.com/embed/" + videoId));
  await expect(page.locator("#ocarinaVideoTitle")).not.toBeEmpty();
});

test("the radio room initializes paused and does not request playback automatically", async ({ page }) => {
  await page.goto("/");
  await page.locator('[data-room-open="RADIO ONLINE"]').click();
  const audio = page.locator("#ocarinaPersistentRadio");
  await expect(audio).toHaveAttribute("preload", "none");
  expect(await audio.evaluate(element => element.paused)).toBe(true);
});

test("gift previews open and restore focus; PNG download is generated", async ({ page }) => {
  await page.goto("/");
  const preview = page.locator("[data-gift-preview]").first();
  await preview.click();
  const dialog = page.locator("#giftPreviewDialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.locator("[data-gift-dialog-title]")).not.toBeEmpty();
  await dialog.locator("[data-gift-dialog-close]").click();
  await expect(dialog).toBeHidden();
  await expect(preview).toBeFocused();

  const downloadButton = page.locator("[data-gift-download]").first();
  const downloadPromise = page.waitForEvent("download");
  await downloadButton.click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(/\.png$/i);
});

test("keyboard users can reveal and use the skip link", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.locator(".skip-link");
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page.locator("#iniciativas")).toBeFocused();
});

test("mobile and desktop layouts do not overflow horizontally", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 360, 390, 768, 1024, 1365]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => ({
      viewport: document.documentElement.clientWidth,
      content: document.documentElement.scrollWidth
    }));
    expect(dimensions.content, "horizontal overflow at " + width + "px").toBeLessThanOrEqual(dimensions.viewport + 1);
  }
});
