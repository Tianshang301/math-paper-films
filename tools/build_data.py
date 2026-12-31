#!/usr/bin/env python3
"""从 openai/math 拉取 overview.tex / CONTENTS.md / lean/docs 并构建 data/catalog.json。"""
import json, os, pathlib, re, sys, time, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
CACHE = ROOT / "tools" / ".cache"
DATA = ROOT / "data"
RAW = "https://raw.githubusercontent.com/openai/math/main/"
sys.path.insert(0, str(ROOT / "tools"))
from tex2uni import tex2text

DISC_ZH = {
    "Number theory": ("数论", "NUMBER THEORY"),
    "Algebraic and complex geometry": ("代数与复几何", "ALGEBRAIC & COMPLEX GEOMETRY"),
    "Real and complex analysis": ("实分析与复分析", "REAL & COMPLEX ANALYSIS"),
    "Convex and metric geometry": ("凸几何与度量几何", "CONVEX & METRIC GEOMETRY"),
    "Theoretical computer science": ("理论计算机科学", "THEORETICAL COMPUTER SCIENCE"),
    "Dynamical systems and ergodic theory": ("动力系统与遍历论", "DYNAMICAL SYSTEMS & ERGODIC THEORY"),
    "Combinatorics": ("组合学", "COMBINATORICS"),
    "Algebra": ("代数", "ALGEBRA"),
    "Probability and statistical mechanics": ("概率与统计力学", "PROBABILITY & STATISTICAL MECHANICS"),
    "Mathematical logic": ("数理逻辑", "MATHEMATICAL LOGIC"),
    "Group theory": ("群论", "GROUP THEORY"),
    "Mathematical physics": ("数学物理", "MATHEMATICAL PHYSICS"),
    "Operator algebras": ("算子代数", "OPERATOR ALGEBRAS"),
    "Topology": ("拓扑学", "TOPOLOGY"),
    "Functional analysis": ("泛函分析", "FUNCTIONAL ANALYSIS"),
    "Differential geometry": ("微分几何", "DIFFERENTIAL GEOMETRY"),
    "Partial differential equations": ("偏微分方程", "PARTIAL DIFFERENTIAL EQUATIONS"),
}
MONTHS = {m: i + 1 for i, m in enumerate(
    ["January", "February", "March", "April", "May", "June", "July", "August",
     "September", "October", "November", "December"])}


def fetch(url, dest, timeout=90):
    dest = pathlib.Path(dest)
    if dest.exists() and dest.stat().st_size > 0:
        return dest.read_text(encoding="utf-8", errors="replace")
    for attempt in range(4):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "math-paper-films-builder"})
            with urllib.request.urlopen(req, timeout=timeout) as r:
                raw = r.read()
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(raw)
            return raw.decode("utf-8", errors="replace")
        except Exception as e:  # noqa
            print("  fetch retry", attempt, url, e)
            time.sleep(2 + attempt * 2)
    raise SystemExit("failed to fetch " + url)


def read_group(s, i):
    depth = 0
    j = i
    while j < len(s):
        if s[j] == '\\':
            j += 2
            continue
        if s[j] == '{':
            depth += 1
        elif s[j] == '}':
            depth -= 1
            if depth == 0:
                return s[i + 1:j], j + 1
        j += 1
    return s[i + 1:], len(s)


def parse_overview(tex):
    families = []
    pos = 0
    cur_disc = None
    pattern = re.compile(r'\\(cataloguesection|resultentry)\s*')
    while True:
        m = pattern.search(tex, pos)
        if not m:
            break
        kind = m.group(1)
        j = m.end()
        while j < len(tex) and tex[j] in ' \t':
            j += 1
        if kind == 'cataloguesection':
            a, j = read_group(tex, j)
            b, j = read_group(tex, j)
            cur_disc = a.strip()
        else:
            a, j = read_group(tex, j)
            b, j = read_group(tex, j)
            c, j = read_group(tex, j)
            d, j = read_group(tex, j)
            fam_id = a.strip()
            if not re.fullmatch(r'\d{3}', fam_id):
                pos = j
                continue
            links = []
            for hm in re.finditer(r'\\href\{([^}]*)\}\{((?:[^{}]|\{[^{}]*\})*)\}', d):
                url, label = hm.group(1).strip(), hm.group(2)
                pdf = url.split('github.com/openai/math/blob/main/', 1)[-1]
                links.append({"url": url, "pdf": pdf, "title": tex2text(label)})
            families.append({
                "id": fam_id,
                "title": tex2text(b),
                "titleRaw": b.strip(),
                "desc": tex2text(c),
                "descRaw": c.strip(),
                "discipline": cur_disc,
                "disciplineZh": DISC_ZH.get(cur_disc, (cur_disc, cur_disc.upper()))[0],
                "disciplineEn": DISC_ZH.get(cur_disc, (cur_disc, cur_disc.upper()))[1],
                "links": links,
            })
        pos = j
    return families


def clean_html_text(s):
    s = re.sub(r'<i>(.*?)</i>', r'\1', s, flags=re.S)
    s = re.sub(r'<sub>(.*?)</sub>', r'_\1', s, flags=re.S)
    s = re.sub(r'<sup>(.*?)</sup>', r'^\1', s, flags=re.S)
    s = re.sub(r'<[^>]+>', '', s)
    s = s.replace('&amp;', '&').replace('&nbsp;', ' ').replace('&emsp;', ' ')
    return s


def parse_contents(md):
    """返回 {pdf_path: {'title':..., 'abstract':...}} 与 family id -> {title, desc}"""
    out = {}
    for cell in re.findall(r'<td>\s*(.*?)\s*</td>', md, flags=re.S):
        cell = cell.strip()
        if not cell:
            continue
        m = re.match(r'^&emsp;\[(?P<t>.+?)\]\((?P<u>(?:[^()]|\([^()]*\))+)\)\s*(?P<abs>.*)$', cell, flags=re.S)
        if m:
            pdf = m.group('u').strip().replace('./', '')
            if not pdf.startswith('preprints/'):
                continue
            abstract = tex2text(clean_html_text(m.group('abs')))
            out[pdf] = {"title": tex2text(m.group('t')), "abstract": abstract}
    return out


def date_from_pdf(pdf):
    m = re.search(r'-([A-Z][a-z]+)-(\d{1,2})-(\d{4})(?:-\d+)?/', pdf)
    if m and m.group(1) in MONTHS:
        return f"{m.group(3)}-{MONTHS[m.group(1)]:02d}-{int(m.group(2)):02d}"
    return ""


def main():
    RAW_DIR = CACHE / "upstream"
    tex = fetch(RAW + "overview.tex", RAW_DIR / "overview.tex")
    md = fetch(RAW + "CONTENTS.md", RAW_DIR / "CONTENTS.md")
    fetch(RAW + "lean/formalization.yaml", RAW_DIR / "formalization.yaml")
    docs = fetch("https://api.github.com/repos/openai/math/contents/lean/docs",
                 RAW_DIR / "lean_docs.json")
    lean_docs = {x["name"] for x in json.loads(docs) if x.get("type") == "file" and x["name"].endswith(".md")}
    traces = fetch("https://api.github.com/repos/openai/math/contents/reasoning_traces",
                   RAW_DIR / "reasoning_traces.json")
    trace_files = [x["name"] for x in json.loads(traces) if x.get("type") == "file"]

    families = parse_overview(tex)
    seen_ids = set(); uniq = []
    for f in families:
        if f["id"] not in seen_ids:
            seen_ids.add(f["id"]); uniq.append(f)
    families = sorted(uniq, key=lambda f: f["id"])
    contents = parse_contents(md)
    missing_abs, missing_link = [], []
    seen_pdfs = set()
    for fam in families:
        fam["hasLeanDoc"] = f"{fam['id']}.md" in lean_docs
        fam["leanDoc"] = f"lean/docs/{fam['id']}.md" if fam["hasLeanDoc"] else ""
        mans = []
        for lk in fam["links"]:
            if not (lk["pdf"].startswith("preprints/") and lk["pdf"].endswith(".pdf")):
                continue
            abstract = contents.get(lk["pdf"], {}).get("abstract", "")
            if not abstract:
                missing_abs.append(lk["pdf"])
            seen_pdfs.add(lk["pdf"])
            mans.append({
                "title": lk["title"],
                "pdf": lk["pdf"],
                "url": lk["url"],
                "date": date_from_pdf(lk["pdf"]),
                "abstract": abstract,
            })
        if not mans:
            missing_link.append(fam["id"])
        fam["mans"] = mans
        if not fam["desc"] and fam["mans"]:
            fam["desc"] = fam["mans"][0]["abstract"].split('. ')[0] + '.'
        fam["dateFrom"], fam["dateTo"] = min((m["date"] for m in mans if m["date"]), default=""), max((m["date"] for m in mans if m["date"]), default="")
    # 摘要里存在但 overview 未挂链接的手稿
    orphan = [p for p in contents if p not in seen_pdfs]
    print("families:", len(families), "| manuscripts:", sum(len(f["mans"]) for f in families))
    print("abstracts parsed:", len(contents), "| missing abstracts:", len(missing_abs), missing_abs[:5])
    print("families w/o links:", missing_link, "| orphan abstracts:", len(orphan), orphan[:3])
    print("lean docs:", len(lean_docs), "| families with lean doc:", sum(f["hasLeanDoc"] for f in families))
    long_desc = sorted(families, key=lambda f: -len(f["desc"]))[:5]
    print("longest desc:", [(f["id"], len(f["desc"]), len(f["title"])) for f in long_desc])
    print("longest title:", sorted(((len(f["title"]), f["id"]) for f in families), reverse=True)[:5])
    maxmans = sorted(((len(f["mans"]), f["id"]) for f in families), reverse=True)[:6]
    print("most manuscripts:", maxmans)

    DATA.mkdir(exist_ok=True)
    payload = {
        "source": "https://github.com/openai/math",
        "generated": time.strftime("%Y-%m-%d"),
        "families": families,
        "leanDocs": sorted(lean_docs),
        "reasoningTraces": trace_files,
    }
    (DATA / "catalog.json").write_text(json.dumps(payload, ensure_ascii=False, indent=1), encoding="utf-8")
    print("wrote data/catalog.json", (DATA / "catalog.json").stat().st_size, "bytes")


if __name__ == "__main__":
    main()
