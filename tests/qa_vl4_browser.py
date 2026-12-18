#!/usr/bin/env python3
"""VL-4 browser check: voiceless.in map links carry the active language. Usage: python tests/qa_vl4_browser.py [home_url]"""
import asyncio, sys
from playwright.async_api import async_playwright
BASE = (sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:8000").rstrip("/")
fails = []
def ok(name, cond, detail=""):
    print(("PASS " if cond else "FAIL ") + name + (f"  [{detail}]" if detail and not cond else ""))
    if not cond: fails.append(name)

async def map_hrefs(p):
    return await p.eval_on_selector_all('a[href*="map.voiceless.in"]', "els => els.map(e => [e.id, e.getAttribute('href')])")

async def main():
    async with async_playwright() as pw:
        b = await pw.chromium.launch()
        for w in (1280, 375):
            ctx = await b.new_context(viewport={"width": w, "height": 850}, is_mobile=w < 500)
            p = await ctx.new_page(); errs = []
            p.on("pageerror", lambda e: errs.append(str(e)))
            await p.goto(BASE + "/?lang=en"); await p.wait_for_timeout(2500)
            for lg in ("hi", "kn", "en"):
                await p.click(f'[data-quick-lang="{lg}"]'); await p.wait_for_timeout(1200)
                hs = await map_hrefs(p)
                ml = [h for i, h in hs if i == "mapLink"]
                ok(f"VL-4 {w}px: after choosing {lg}, 'My District map' links to ?lang={lg}", ml == [f"https://map.voiceless.in/?lang={lg}"], str(ml))
                bad = [h for _, h in hs if f"lang={lg}" not in h]
                ok(f"VL-4 {w}px: every map link carries lang={lg} ({len(hs)} links)", hs and not bad, str(bad))
            tj = [h for i, h in await map_hrefs(p) if i == "topoMapJump"]
            ok(f"VL-4 {w}px: district jump link keeps its #d= hash after ?lang=", not tj or "#d=" in tj[0], str(tj))
            ok(f"VL-4 {w}px: no page errors", not errs, "; ".join(errs[:3]))
            await ctx.close()
        await b.close()
    print(f"\n{len(fails)} failed" if fails else "\nall passed")
    sys.exit(1 if fails else 0)
asyncio.run(main())
