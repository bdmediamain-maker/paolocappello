"""
Rewrite the IMAGE_URLS block in js/projects-data.js to point to local paths
(assets/images/projects/<id>/<id>-NN.jpg) by reading the actual files on disk.
"""
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROJECTS_JS = os.path.join(ROOT, 'js', 'projects-data.js')
ASSETS = os.path.join(ROOT, 'assets', 'images', 'projects')

# Preserve PROJECTS order
def parse_projects_order(content):
    out = []
    m = re.search(r'var PROJECTS = \[(.+?)\n\];', content, re.DOTALL)
    if not m:
        raise SystemExit('PROJECTS array not found')
    for entry in re.finditer(r"id:\s*'([a-z0-9\-]+)'", m.group(1)):
        out.append(entry.group(1))
    return out

def collect_files(pid):
    folder = os.path.join(ASSETS, pid)
    if not os.path.isdir(folder):
        return []
    files = sorted(f for f in os.listdir(folder) if f.lower().endswith(('.jpg', '.jpeg', '.png')))
    return [f'assets/images/projects/{pid}/{f}' for f in files]

def build_block(ids):
    lines = ['var IMAGE_URLS = {']
    pad = max(len(pid) for pid in ids) + 2  # for quotes
    for pid in ids:
        files = collect_files(pid)
        if not files:
            print(f'  WARN no files for {pid}')
            files = []
        key = f"'{pid}':"
        arr = "[" + ", ".join(f"'{p}'" for p in files) + "]"
        lines.append(f'  {key.ljust(pad+2)} {arr},')
    lines.append('};')
    return '\n'.join(lines)

def main():
    with open(PROJECTS_JS, 'r', encoding='utf-8') as f:
        content = f.read()

    ids = parse_projects_order(content)
    new_block = build_block(ids)

    # Replace the existing IMAGE_URLS block (keep section comment above it)
    new_content = re.sub(
        r'var IMAGE_URLS = \{.+?\n\};',
        new_block,
        content,
        count=1,
        flags=re.DOTALL,
    )

    if new_content == content:
        raise SystemExit('IMAGE_URLS block not replaced!')

    with open(PROJECTS_JS, 'w', encoding='utf-8') as f:
        f.write(new_content)

    print(f'[migrate] rewrote IMAGE_URLS for {len(ids)} projects')

if __name__ == '__main__':
    main()
