"""Run with Playwright against the local XOXMAS preview."""
import os
from playwright.sync_api import sync_playwright

base = os.getenv("XOX_PREVIEW", "http://localhost:8199").rstrip("/")
with sync_playwright() as api:
    browser = api.chromium.launch(executable_path=os.getenv("CHROMIUM") or None)
    for width, height, lang in [(375, 812, "en"), (1440, 900, "zh")]:
        page = browser.new_page(viewport={"width": width, "height": height})
        page.set_default_timeout(8000)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(f"{base}/race.html?entry=1&review=profile&lang={lang}")
        page.click("[data-do=auth]")
        page.click("[data-do=titles]")
        for title in (5, 2, 1):
            page.click(f"[data-pin='{title}']")
        page.click("[data-title-id='5']")
        page.click("#privacy46 summary")
        page.check("#openStats")
        for field in ("volume", "roi", "dna", "titles"):
            page.uncheck(f"[data-visibility={field}]")
        page.click("#saveProfile")
        page.reload()
        page.wait_for_selector(".displayPiece")
        assert page.locator(".displayPiece").first.get_attribute("data-emblem") == "5"
        page.click("#preview46")
        assert not page.locator(".gallery44,[data-pane=dna],.mainHonor .engraved").count()
        assert all(x not in page.locator(".pass46").inner_text() for x in ("150,000", "8.42"))
        page.click("#preview46")
        page.click("[data-do=shareID]")
        page.wait_for_selector(".sharePanel .actions button:enabled")
        assert page.locator(".checks input:disabled").count() >= 3
        assert not page.locator(".checks input:disabled:checked").count()
        assert not errors, errors
        page.close()
    browser.close()
