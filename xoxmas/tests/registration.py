"""Run with Playwright against the preview or a local server serving xoxmas/v2."""
import os
from playwright.sync_api import sync_playwright

base = os.getenv("XOX_PREVIEW", "http://localhost:8199").rstrip("/")
with sync_playwright() as api:
    browser = api.chromium.launch(executable_path=os.getenv("CHROMIUM") or None)
    for device, width, height in [("mobile",390,844),("desktop",1440,900)]:
        page = browser.new_page(viewport={"width": width,"height": height},has_touch=True)
        page.goto(f"{base}/{device}.html?page=entry")
        frame = page.frames[-1]
        frame.wait_for_selector("#entryPoster[open]")
        jumps = []
        page.on("framenavigated", lambda target: jumps.append(target.url))
        frame.evaluate("window.registrationDocument = true")
        frame.tap("[data-do=signup]")
        frame.wait_for_selector(".giftTrack")
        frame.wait_for_timeout(1000)
        assert not jumps, jumps
        assert frame.evaluate("window.registrationDocument && demo.auth && level===0 && xp===0 && !document.querySelector('dialog[open]')")
        page.close()
    browser.close()
