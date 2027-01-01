#!/usr/bin/env python3
"""把模块化站点打包成可双击打开 / 可直接预览的单文件版本。
用法：python build.py 003
内联样式表时，若 CSS 引用相对字体文件（如 KaTeX 的 fonts/*.woff2），
会把字体转成 data URI 一并内联，保证 file:// 下也能正常显示公式。
"""
import base64, mimetypes, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent
ep = sys.argv[1] if len(sys.argv) > 1 else "003"
src = (ROOT / "episodes" / f"{ep}.html").read_text(encoding="utf-8")


def embed_fonts(css, css_dir):
    def repl(m):
        f = (css_dir / m.group(1)).resolve()
        if not f.exists():
            return m.group(0)
        mime = mimetypes.guess_type(f.name)[0] or "font/woff2"
        data = base64.b64encode(f.read_bytes()).decode("ascii")
        return f"url(data:{mime};base64,{data})"
    return re.sub(r'url\(([^)]+\.woff2?)\)', repl, css)


def inline(match, base, tag):
    path = match.group(1)
    if re.match(r"^[a-z]+://", path):
        return match.group(0)
    p = (base / path).resolve()
    text = p.read_text(encoding="utf-8")
    if tag == "link":
        if "url(fonts/" in text:
            text = embed_fonts(text, p.parent)
        return f"<style>\n{text}\n</style>"
    return f"<script>\n{text}\n</script>"


src = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: inline(m, ROOT / "episodes", "link"), src)
src = re.sub(r'<script src="([^"]+)"></script>', lambda m: inline(m, ROOT / "episodes", "script"), src)
out = ROOT / "preview" / f"episode-{ep}-standalone.html"
out.parent.mkdir(exist_ok=True)
out.write_text(src, encoding="utf-8")
print(f"built {out} ({out.stat().st_size:,} bytes)")
