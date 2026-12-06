import json, os
ROOT = os.path.join(os.path.dirname(__file__), "..", "..")
DATE = "2026-12-06"

def C(name, role, light=None, dark=None):
    d = {"name": name, "role": role}
    if light: d["light"] = light
    if dark: d["dark"] = dark
    return d

def S(name, size, lh, w, tr=None):
    d = {"name": name, "size": size, "lineHeight": lh, "weight": w}
    if tr: d["tracking"] = tr
    return d

def fonts_url(*fams):
    return "https://fonts.googleapis.com/css2?" + "&".join("family=" + f for f in fams) + "&display=swap"

def write(slug, meta, tokens, guide):
    base = os.path.join(ROOT, "content", "templates", slug)
    os.makedirs(base, exist_ok=True)
    previews = meta.pop("previews", ["landing"])
    m = {
        "id": "tpl_" + slug.replace("-", "_"), "slug": slug, "status": "published", "version": "1.0.0",
        "createdAt": DATE, "updatedAt": DATE, "license": "MIT — estilo original do DesignVault",
        "popularity": 0, **meta,
        "previews": [{"variant": v, "path": f"/previews/{slug}/{v}.html"} for v in previews],
    }
    for name, data in (("metadata.json", m), ("tokens.json", tokens), ("guide.json", guide)):
        with open(os.path.join(base, name), "w") as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
            f.write("\n")
