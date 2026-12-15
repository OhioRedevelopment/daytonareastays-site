#!/usr/bin/env python3
"""Builds the site files from backup/ (the original Squarespace Code Injection) + src/.

Output:
  dist/site.css   - all custom CSS
  dist/head.js    - property list + helpers + every original header script (same order)
  dist/foot.js    - every original footer script (same order)
  loader/header.html, loader/footer.html - the short code that goes in Squarespace Code Injection

Every original script runs through (0,eval) in its own try/catch, so it behaves exactly as it did
as a separate inline <script>: same global scope, and one script's error can't stop the others.
"""
import json, re, sys, pathlib

ROOT = pathlib.Path(__file__).resolve().parent
BASE_URL = "https://ohioredevelopment.github.io/daytonareastays-site/dist/"

def read(p): return (ROOT / p).read_text(encoding="utf-8")

def sub_once(pattern, repl, text, label, flags=re.S):
    new, n = re.subn(pattern, lambda m: repl, text, count=1, flags=flags)
    if n != 1:
        sys.exit(f"BUILD FAILED: pattern for {label!r} matched {n} times")
    return new

def replace_once(old, new, text, label):
    if text.count(old) != 1:
        sys.exit(f"BUILD FAILED: text for {label!r} found {text.count(old)} times")
    return text.replace(old, new)

def parts(html):
    """Split Code Injection HTML into ordered (kind, attrs, body) items."""
    items, pos = [], 0
    for m in re.finditer(r'<(script|style)([^>]*)>(.*?)</\1>', html, re.S):
        items.append((m.group(1), m.group(2), m.group(3)))
    return items

def script_id(attrs):
    m = re.search(r'id="([^"]+)"', attrs)
    return m.group(1) if m else ""

def transform(sid, body):
    if sid == "dayton-airbnbs-seo-enhancements":
        body = sub_once(r'var p=\{\n"/cottage-damore-miamisburg".*?\}\[path\];', 'var p=(window.DAS?DAS.seoMap():{})[path];', body, sid)
    elif sid == "dayton-airbnbs-verified-review-sections-script":
        body = sub_once(r'var reviews=\{\n"/cottage-damore-miamisburg".*?\n\};', 'var reviews=window.DAS?DAS.reviewMap():{};', body, sid)
    elif sid == "dayton-airbnbs-property-comparison-script":
        body = sub_once(r"<tbody>'\+\n'<tr><td data-label=\"Property\">.*?</tr>'\+\n'</tbody>", "<tbody>'+(window.DAS?DAS.comparisonRows():'')+'</tbody>", body, sid)
    elif sid == "das-link-policy-20261029":
        body, n = re.subn(r"var homes=(\['/cottage-damore-miamisburg'[^\]]*\]);", r"var homes=window.DAS?DAS.paths():\1;", body, count=1)
        if n != 1: sys.exit("BUILD FAILED: link policy")
    elif sid == "dayton-deferred-map-library":
        body = replace_once("initialize();", "initialize();if(id==='dayton-area-map'&&window.DAS&&DAS.addMissingMapPins)DAS.addMissingMapPins(element);", body, sid)
    elif sid == "das-guest-improvements-20261014-script":
        body = sub_once(r'var facts=\{\s*"/cottage-damore-miamisburg".*?\n\};', 'var facts=window.DAS?DAS.factsMap():{};', body, sid)
        body = replace_once("['Full kitchen · Wi-Fi','Free on-site parking']", "['Full kitchen · Wi-Fi',f.parking||'Free on-site parking']", body, sid)
        body = replace_once(" Longer-stay availability and terms require confirmation.'", "'", body, sid)
    elif sid == "das-property-home-strip-script":
        body = sub_once(r'var homes=\[\{"alt".*?\}\];', 'var homes=window.DAS?DAS.stripList():[];', body, sid)
        body = replace_once("'All five Dayton-area vacation rentals'", "'All our Dayton-area vacation rentals'", body, sid)
    elif sid == "" and "var bookingHomes=" in body:
        body = sub_once(r'var bookingHomes=\{"/cottage-damore-miamisburg".*?\}\};', 'var bookingHomes=window.DAS?DAS.bookingMap():{};', body, "bookingHomes")
        body = replace_once(".forEach(function(row){var a=document.createElement('a');a.href=f[row[0]];",
                            ".forEach(function(row){if(!f[row[0]])return;var a=document.createElement('a');a.href=f[row[0]];", body, "bookingChoices")
    return body

def runner_block(sid, body):
    label = sid or "inline-script"
    return "__dasRun(%s,%s);\n" % (json.dumps(label), json.dumps(body))

RUNNER = """/* Runs each original Code Injection script in the global scope, isolated like a separate <script>. */
window.__dasRun=window.__dasRun||function(id,code){try{(0,eval)(code);}catch(e){if(window.console)console.warn('[DAS] script '+id+' failed',e);}};
"""

def build():
    header, footer = read("backup/header.html"), read("backup/footer.html")
    css, head_js, foot_js = [], [RUNNER, read("src/homes.js"), read("src/events.js"), read("src/das-helpers.js"), read("src/home-cards.js"), read("src/warm-properties.js"), read("src/warm-house.js"), read("src/house-booking.js"), read("src/warm-page.js"), read("src/guide-events.js")], [RUNNER, read("src/house-page.js")]
    keep_inline_head = []
    for kind, attrs, body in parts(header):
        sid = script_id(attrs)
        if kind == "style":
            css.append(f"/* {sid} */\n{body.strip()}\n")
        elif 'application/ld+json' in attrs:
            keep_inline_head.append(f"<script{attrs}>{body}</script>")
        else:
            head_js.append(runner_block(sid, transform(sid, body)))
    for kind, attrs, body in parts(footer):
        sid = script_id(attrs)
        if kind == "style":
            css.append(f"/* {sid} (from footer) */\n{body.strip()}\n")
        else:
            foot_js.append(runner_block(sid, transform(sid, body)))
    meta = re.search(r'<meta name="google-site-verification"[^>]*>', header).group(0)
    privacy = re.search(r'<div id="das-privacy-link".*?</div>', footer, re.S).group(0)

    out = ROOT / "dist"; out.mkdir(exist_ok=True)
    css.append("/* src/site-extra.css */\n" + read("src/site-extra.css"))
    (out / "site.css").write_text("\n".join(css), encoding="utf-8")
    (out / "head.js").write_text("\n".join(head_js), encoding="utf-8")
    (out / "foot.js").write_text("\n".join(foot_js), encoding="utf-8")

    loader = ROOT / "loader"; loader.mkdir(exist_ok=True)
    (loader / "header.html").write_text(
        "<!-- Dayton Area Stays custom code lives in GitHub: OhioRedevelopment/daytonareastays-site (edit there, not here). -->\n"
        f"{meta}\n<link rel=\"stylesheet\" href=\"{BASE_URL}site.css\">\n<script src=\"{BASE_URL}head.js\"></script>\n"
        + "\n".join(keep_inline_head) + "\n", encoding="utf-8")
    (loader / "footer.html").write_text(
        f"{privacy}\n<script src=\"{BASE_URL}foot.js\"></script>\n", encoding="utf-8")
    print("built:", {p.name: p.stat().st_size for p in list(out.iterdir()) + list(loader.iterdir())})

if __name__ == "__main__":
    build()
