#!/usr/bin/env python3
"""把模块化站点打包成可双击打开 / 可直接预览的单文件版本。
用法：python build.py 003
"""
import pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent
ep = sys.argv[1] if len(sys.argv) > 1 else "003"
src = (ROOT / "episodes" / f"{ep}.html").read_text(encoding="utf-8")

def inline(match, base, tag):
    path = match.group(1)
    p = (base / path).resolve()
    text = p.read_text(encoding="utf-8")
    return f"<style>\n{text}\n</style>" if tag == "link" else f"<script>\n{text}\n</script>"

src = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: inline(m, ROOT / "episodes", "link"), src)
src = re.sub(r'<script src="([^"]+)"></script>', lambda m: inline(m, ROOT / "episodes", "script"), src)
out = ROOT / "preview" / f"episode-{ep}-standalone.html"
out.parent.mkdir(exist_ok=True)
out.write_text(src, encoding="utf-8")
print(f"built {out} ({out.stat().st_size:,} bytes)")
