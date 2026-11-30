"""Turn downloaded cuberto.com/services/<slug>/ pages into src/components/sites/cuberto/services/services.json.

Usage: python3 scripts/cuberto-services.py <dir-with-slug.html-files> [--download]

The service pages are built from the site's section components (Intro, Bento, Overview, Logoreel,
Stacked, QuickContact, Feature, Summary, Faq, Outro). With --download, every image they use is
fetched into public/sites/cuberto/services/ (needs network access to cuberto.com).
"""

import json
import os
import re
import subprocess
import sys

sys.path.insert(0, os.path.dirname(__file__))
from importlib import import_module

cases = import_module("cuberto-cases")  # reuse the HTML tree + rich-text helpers
Node, Tree, has, inline, blocks = cases.Node, cases.Tree, cases.has, cases.inline, cases.blocks

SLUGS = ["product-design", "web-design-development", "ux-ui-design", "creative-development"]
PUBLIC = "public/sites/cuberto/services"
LOCAL = "/sites/cuberto/services"
DOWNLOADS = {}


def asset(src):
    """Remote image → local path. /_astro files keep their hashed names; project logos get <slug>-logo."""
    src = src.split("?")[0]
    if src.startswith("/assets/projects/"):
        name = src.split("/")[3] + "-logo" + os.path.splitext(src)[1]
    else:
        name = os.path.basename(src)
    DOWNLOADS[name] = src
    return f"{LOCAL}/{name}"


def img_src(n):
    img = n.find(lambda x: x.tag == "img")
    return asset(img.attrs["src"]) if img else None


def text_of(n):
    """All text inside a node, whitespace collapsed."""
    def walk(x):
        return "".join(c if isinstance(c, str) else walk(c) for c in x.children)
    return re.sub(r"\s+", " ", walk(n)).strip()


def svgs(raw):
    return re.findall(r"<svg.*?</svg>", raw, re.S)


def clean_svg(svg):
    svg = re.sub(r' data-astro-cid-\w+(="[^"]*")?', "", svg)
    return re.sub(r"\s+", " ", svg).strip()


def intro(sec):
    return {
        "type": "intro",
        "bg": img_src(sec.find(has("bg"))),
        "title": inline(sec.find(lambda x: x.tag == "h1")),
        "text": blocks(sec.find(has("text"))),
    }


def bento(sec):
    items = []
    for it in sec.find(has("items")).kids():
        items.append({
            "lg": "-lg" in it.cls,
            "title": text_of(it.find(has("item__title")).find(lambda x: x.tag == "h3")),
            "text": blocks(it.find(has("item__text"))),
            "img": img_src(it.find(has("item__media"))),
        })
    return {"type": "bento", "header": text_of(sec.find(has("header"))), "items": items}


def overview(sec, raw):
    out = {"type": "overview"}
    container = sec.find(has("Container"))
    icons = iter(clean_svg(x) for x in svgs(raw))
    for c in container.kids():
        if "header" in c.cls:
            out["header"] = inline(c.find(lambda x: x.tag in ("h2", "h3")))
        elif "divider" in c.cls:
            out["divider"] = True
        elif "grid" in c.cls:
            cap = c.find(has("caption"))
            if cap:
                h = cap.find(lambda x: x.tag in ("h2", "h3"))
                out["caption"] = {"tag": h.tag, "content": inline(h)}
            text = c.find(has("text"))
            if text:
                out["text"] = blocks(text)
        elif "tiles" in c.cls:
            out["tiles"] = []
            for el in c.kids():
                tile = {"highlighted": "-highlighted" in el.cls, "caption": "", "text": blocks(el.find(has("tile__text")))}
                if "-lg" in el.cls:
                    tile["lg"] = True
                if el.find(has("tile__icon")):
                    tile["icon"] = next(icons)
                title = el.find(has("tile__title"))
                if title:
                    tile["title"] = text_of(title)
                desc = el.find(has("tile__description"))
                if desc:
                    tile["description"] = blocks(desc)
                out["tiles"].append(tile)
        elif "note" in c.cls:
            out["note"] = blocks(c)
    return out


def logoreel(sec):
    logos = []
    for it in sec.find(has("items")).kids():
        img = it.find(lambda x: x.tag == "img")
        logo = {"src": asset(img.attrs["src"]), "alt": img.attrs.get("alt", "")}
        if it.tag == "a":
            logo["project"] = it.attrs["href"].strip("/").split("/")[-1]
        logos.append(logo)
    return {"type": "logoreel", "header": text_of(sec.find(has("header"))), "logos": logos}


def stacked(sec, raw):
    logos = iter(clean_svg(s) for s in svgs(raw))
    items = []
    for it in sec.find(has("items")).kids():
        items.append({
            "logo": next(logos),
            "title": text_of(it.find(has("item__title"))),
            "text": blocks(it.find(has("item__text"))),
            "img": img_src(it.find(has("item__cover"))),
        })
    return {"type": "stacked", "header": text_of(sec.find(has("header"))), "items": items}


def quickcontact(sec):
    return {"type": "quickcontact", "header": text_of(sec.find(has("header"))), "bg": img_src(sec.find(has("bg")))}


def feature(sec):
    items = []
    for it in sec.find(has("items")).kids():
        items.append({
            "title": text_of(it.find(has("item__title"))),
            "text": blocks(it.find(has("item__text"))),
            "bg": img_src(it.find(has("item__bg"))),
        })
    return {"type": "feature", "header": text_of(sec.find(has("header"))), "items": items}


def summary(sec, raw):
    header = sec.find(has("header"))
    out = {"type": "summary", "header": inline(header.find(lambda x: x.tag == "h2"))}
    if sec.find(has("testimonials")):
        out["testimonials"] = [
            {"text": text_of(t.find(has("testimonial__text"))), "logo": img_src(t)}
            for t in sec.find(has("testimonials")).kids()
        ]
        return out
    icons = iter(clean_svg(s) for s in svgs(raw))
    out["items"] = []
    for g in sec.find_all(lambda x: "grid" in x.cls):
        icon = g.find(lambda x: "icon" in x.cls)
        motion = "stroke" if "-stroka" in icon.cls else "spinReverse" if "-cw" in icon.cls else "spin"
        out["items"].append({
            "icon": next(icons),
            "motion": motion,
            "title": text_of(g.find(has("caption"))),
            "text": blocks(g.find(has("text"))),
        })
    return out


def faq(sec):
    return {
        "type": "faq",
        "header": text_of(sec.find(has("header"))),
        "items": [
            {"q": text_of(d.find(has("item__title"))), "a": blocks(d.find(has("item__text")))}
            for d in sec.find_all(lambda x: x.tag == "details")
        ],
    }


def outro(sec):
    return {
        "type": "outro",
        "header": text_of(sec.find(has("header"))),
        "text": text_of(sec.find(has("text")).find(lambda x: x.tag == "p")),
    }


def parse(path):
    html = open(path, encoding="utf-8").read()
    t = Tree()
    t.feed(html)
    main = t.root.find(lambda n: n.tag == "main")
    raw_main = html[html.find("<main"):html.find("</main>")]
    raw_sections = re.split(r"(?=<section )", raw_main)[1:]
    title = "".join(t.root.find(lambda n: n.tag == "title").children).strip()
    desc = t.root.find(lambda n: n.tag == "meta" and n.attrs.get("name") == "description")
    page = {"slug": os.path.basename(path)[:-5], "metaTitle": title,
            "metaDescription": desc.attrs.get("content", "") if desc else "", "sections": []}
    secs = [s for s in main.kids() if s.tag == "section"]
    assert len(secs) == len(raw_sections), path
    for sec, raw in zip(secs, raw_sections):
        kind = sec.cls[0]
        parsers = {
            "IntroSection": lambda: intro(sec),
            "BentoSection": lambda: bento(sec),
            "OverviewSection": lambda: overview(sec, raw),
            "LogoreelSection": lambda: logoreel(sec),
            "StackedSection": lambda: stacked(sec, raw),
            "QuickContactSection": lambda: quickcontact(sec),
            "FeatureSection": lambda: feature(sec),
            "SummarySection": lambda: summary(sec, raw),
            "FaqSection": lambda: faq(sec),
            "OutroSection": lambda: outro(sec),
        }
        if kind not in parsers:
            raise SystemExit(f"{path}: unknown section {kind}")
        page["sections"].append(parsers[kind]())
    return page


if __name__ == "__main__":
    src = sys.argv[1]
    pages = [parse(os.path.join(src, f"{s}.html")) for s in SLUGS]
    out = "src/components/sites/cuberto/services/services.json"
    os.makedirs(os.path.dirname(out), exist_ok=True)
    json.dump(pages, open(out, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{len(pages)} pages, {sum(len(p['sections']) for p in pages)} sections, {len(DOWNLOADS)} images -> {out}")
    if "--download" in sys.argv:
        os.makedirs(PUBLIC, exist_ok=True)
        for name, remote in DOWNLOADS.items():
            dest = os.path.join(PUBLIC, name)
            if os.path.exists(dest):
                continue
            r = subprocess.run(["curl", "-sS", "--fail", "--resolve", "cuberto.com:443:216.150.16.65",
                                "-A", "Mozilla/5.0", "https://cuberto.com" + remote, "-o", dest])
            if r.returncode:
                print("FAIL", remote)
