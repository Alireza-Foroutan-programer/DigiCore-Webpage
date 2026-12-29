#!/usr/bin/env python3
"""Generate the repository's human-readable Paths tree.html file."""

from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo
from html import escape
import subprocess

OUTPUT = Path("Paths tree.html")
REPO_URL = "https://github.com/Alireza-Foroutan-programer/DigiCore-Webpage"


def git(*args):
    return subprocess.check_output(["git", *args], text=True).strip()


def structure_signature(paths):
    # FNV-1a over Unicode code points; mirrored by this script on every run.
    value = 2166136261
    for char in "\n".join(paths):
        value ^= ord(char)
        value = (value * 16777619) & 0xFFFFFFFF
    return f"{value:08x}"


def file_kind(path):
    suffix = Path(path).suffix.lower()
    kinds = {
        ".html": "HTML",
        ".css": "CSS",
        ".js": "JavaScript",
        ".mjs": "JavaScript module",
        ".ts": "TypeScript",
        ".json": "JSON",
        ".md": "Markdown",
        ".yml": "YAML workflow/config",
        ".yaml": "YAML",
        ".svg": "SVG image",
        ".png": "PNG image",
        ".jpg": "JPEG image",
        ".jpeg": "JPEG image",
        ".webp": "WebP image",
        ".py": "Python",
        ".txt": "Text",
        ".zip": "ZIP archive",
    }
    return kinds.get(suffix, "File")


def make_node():
    return {"dirs": {}, "files": []}


def add_path(root, path):
    parts = path.split("/")
    node = root
    for part in parts[:-1]:
        node = node["dirs"].setdefault(part, make_node())
    node["files"].append(parts[-1])


def render_tree(node, prefix=""):
    rows = []
    entries = [(name, "dir", child) for name, child in node["dirs"].items()]
    entries += [(name, "file", None) for name in node["files"]]
    entries.sort(key=lambda item: (item[1] != "dir", item[0].casefold()))

    for index, (name, kind, child) in enumerate(entries):
        last = index == len(entries) - 1
        branch = "└── " if last else "├── "
        next_prefix = prefix + ("    " if last else "│   ")
        if kind == "dir":
            rows.append(f'<li class="directory"><details open><summary><span class="folder-icon">▸</span>{escape(name)}/</summary><ul>{render_tree(child, next_prefix)}</ul></details></li>')
        else:
            path = prefix_path(child, name, prefix) if False else None
            rows.append(f'<li class="file" data-name="{escape(name, quote=True)}"><span class="file-icon">·</span><span class="file-name">{escape(name)}</span><span class="file-kind">{escape(file_kind(name))}</span></li>')
    return "".join(rows)


def render_node(node, current_path=""):
    rows = []
    entries = [(name, "dir", child) for name, child in node["dirs"].items()]
    entries += [(name, "file", None) for name in node["files"]]
    entries.sort(key=lambda item: (item[1] != "dir", item[0].casefold()))

    for name, kind, child in entries:
        full_path = f"{current_path}/{name}".lstrip("/")
        if kind == "dir":
            rows.append(
                f'<li class="directory" data-path="{escape(full_path, quote=True)}">'
                f'<details open><summary><span class="folder-icon">▾</span>'
                f'<span>{escape(name)}/</span></summary><ul>{render_node(child, full_path)}</ul></details></li>'
            )
        else:
            href = REPO_URL + "/blob/main/" + "/".join(escape(part, quote=True) for part in full_path.split("/"))
            rows.append(
                f'<li class="file" data-path="{escape(full_path, quote=True)}">'
                f'<span class="file-icon">↳</span>'
                f'<a href="{href}" target="_blank" rel="noopener noreferrer">{escape(name)}</a>'
                f'<span class="file-kind">{escape(file_kind(name))}</span></li>'
            )
    return "".join(rows)


def main():
    paths = sorted(
        p for p in git("ls-files", "-z").split("\0")
        if p and not p.startswith(".git/")
    )
    signature = structure_signature(paths)

    if OUTPUT.exists():
        previous = OUTPUT.read_text(encoding="utf-8")
        marker = f'data-structure-signature="{signature}"'
        if marker in previous:
            print("Paths tree is already up to date; no structural changes detected.")
            return

    root = make_node()
    for path in paths:
        add_path(root, path)

    generated_at = datetime.now(ZoneInfo("Asia/Tehran")).strftime("%Y-%m-%d %H:%M:%S %Z")
    commit = git("rev-parse", "--short", "HEAD")
    file_count = len(paths)
    directory_count = sum(path.count("/") for path in paths)
    tree_html = render_node(root)

    document = f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Automatically generated file and folder map for the DigiCore-Webpage repository.">
  <meta name="generator" content="DigiCore Paths Tree generator">
  <meta data-structure-signature="{signature}">
  <title>Paths tree — DigiCore Webpage</title>
  <style>
    :root {{ color-scheme: dark; --bg:#0b1020; --panel:#121a2d; --line:#26334c; --text:#e7edf8; --muted:#91a0b8; --accent:#75b7ff; }}
    * {{ box-sizing:border-box; }}
    body {{ margin:0; padding:32px 18px 56px; background:radial-gradient(ellipse at top,#17233d 0,var(--bg) 58%); color:var(--text); font:15px/1.6 system-ui,-apple-system,"Segoe UI",sans-serif; }}
    main {{ max-width:1100px; margin:auto; }}
    header,.tree-panel {{ background:rgba(18,26,45,.92); border:1px solid var(--line); border-radius:18px; padding:22px; }}
    h1 {{ margin:0 0 6px; font-size:clamp(25px,4vw,36px); }}
    .sub,.meta {{ color:var(--muted); }}
    .meta {{ display:flex; flex-wrap:wrap; gap:8px 18px; margin-top:14px; font-size:13px; }}
    .toolbar {{ display:flex; gap:10px; flex-wrap:wrap; margin:18px 0; }}
    input {{ flex:1; min-width:220px; padding:12px 14px; border-radius:10px; border:1px solid var(--line); background:#0b1325; color:var(--text); font:inherit; }}
    button {{ padding:10px 14px; border:1px solid var(--line); border-radius:10px; background:#1b2942; color:var(--text); cursor:pointer; }}
    button:hover {{ border-color:var(--accent); }}
    .tree-panel {{ overflow:auto; }}
    ul {{ list-style:none; margin:5px 0 5px 14px; padding:0 0 0 16px; border-left:1px solid var(--line); }}
    .tree-root {{ margin:0; padding:0; border:0; }}
    li {{ margin:5px 0; }}
    summary {{ display:flex; align-items:center; gap:7px; cursor:pointer; color:#c9dcf7; font-weight:600; }}
    .folder-icon {{ color:#f0c879; }}
    .file {{ display:flex; align-items:center; gap:8px; min-height:27px; }}
    .file-icon {{ color:var(--accent); }}
    a {{ color:var(--text); text-decoration:none; overflow-wrap:anywhere; }}
    a:hover {{ color:var(--accent); text-decoration:underline; }}
    .file-kind {{ margin-left:auto; color:var(--muted); font-size:12px; white-space:nowrap; }}
    .empty {{ color:var(--muted); padding:14px; }}
    footer {{ color:var(--muted); font-size:12px; margin:16px 4px; }}
    @media(max-width:600px) {{ body {{ padding:16px 10px 36px; }} header,.tree-panel {{ padding:15px; }} .file-kind {{ font-size:10px; }} }}
  </style>
</head>
<body>
<main>
  <header>
    <h1>Paths tree</h1>
    <div class="sub">A live structural map of the DigiCore-Webpage GitHub repository.</div>
    <div class="meta">
      <span>{file_count} tracked files</span>
      <span>Generated: {escape(generated_at)}</span>
      <span>Source commit: {escape(commit)}</span>
      <span>Structure ID: {signature}</span>
    </div>
  </header>
  <div class="toolbar">
    <input id="filter" type="search" placeholder="Search files and folders…" aria-label="Search repository paths">
    <button id="expand">Expand all</button>
    <button id="collapse">Collapse all</button>
  </div>
  <section class="tree-panel" aria-label="Repository file tree">
    <ul class="tree-root">{tree_html}</ul>
    <div id="empty" class="empty" hidden>No matching paths.</div>
  </section>
  <footer>Generated automatically from Git's tracked-file list. Historical Legecy snapshots are included because they are part of the repository.</footer>
</main>
<script>
  const filter = document.getElementById('filter');
  const items = [...document.querySelectorAll('.tree-panel li')];
  const empty = document.getElementById('empty');
  function applyFilter() {{
    const query = filter.value.trim().toLowerCase();
    let visibleFiles = 0;
    for (const item of items) {{
      const isFile = item.classList.contains('file');
      const match = !query || (item.dataset.path || '').toLowerCase().includes(query);
      if (isFile) {{
        item.hidden = !match;
        if (match) visibleFiles++;
      }}
    }}
    for (const item of [...items].filter(x => x.classList.contains('directory')).reverse()) {{
      const hasVisibleChild = [...item.querySelectorAll('li')].some(child => !child.hidden);
      item.hidden = !!query && !hasVisibleChild && !(item.dataset.path || '').toLowerCase().includes(query);
      if (query && !item.hidden && item.querySelector('summary')) item.querySelector('details').open = true;
    }}
    empty.hidden = visibleFiles !== 0;
  }}
  filter.addEventListener('input', applyFilter);
  document.getElementById('expand').addEventListener('click', () => document.querySelectorAll('details').forEach(x => x.open = true));
  document.getElementById('collapse').addEventListener('click', () => document.querySelectorAll('details').forEach(x => x.open = false));
</script>
</body>
</html>
"""
    OUTPUT.write_text(document, encoding="utf-8")
    print(f"Generated {OUTPUT} with {file_count} tracked files (structure {signature}).")


if __name__ == "__main__":
    main()
