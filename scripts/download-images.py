"""
Download all paolocappello.com remote photos into local assets/.
Reads URLs from js/projects-data.js and writes to assets/images/projects/{id}/{id}-NN.jpg
Plus hero photos to assets/images/hero/hero-N.jpg
"""
import os
import re
import sys
import urllib.request
import urllib.error
import concurrent.futures
from urllib.parse import urlparse, unquote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PROJECTS_JS = os.path.join(ROOT, 'js', 'projects-data.js')
ASSETS_PROJECTS = os.path.join(ROOT, 'assets', 'images', 'projects')
ASSETS_HERO = os.path.join(ROOT, 'assets', 'images', 'hero')

HERO_URLS = [
    'https://www.paolocappello.com/wp-content/uploads/2015/11/125-1100x712.jpg',
    'https://www.paolocappello.com/wp-content/uploads/2020/10/Milonga-1100x754.jpg',
    'https://www.paolocappello.com/wp-content/uploads/2017/10/M_L9232-1-1100x825.jpg',
    'https://www.paolocappello.com/wp-content/uploads/2014/11/0021-FM-1100x1466.jpg',
]


def parse_image_urls():
    with open(PROJECTS_JS, 'r', encoding='utf-8') as f:
        content = f.read()
    m = re.search(r'var IMAGE_URLS = \{(.+?)\n\};', content, re.DOTALL)
    if not m:
        raise SystemExit("Could not find IMAGE_URLS in projects-data.js")
    section = m.group(1)
    out = {}
    for entry in re.finditer(r"'([a-z0-9\-]+)':\s*\[([^\]]+)\]", section):
        pid = entry.group(1)
        urls = re.findall(r"'(https?://[^']+)'", entry.group(2))
        out[pid] = urls
    return out


def build_jobs(image_urls):
    jobs = []
    # Hero
    for i, url in enumerate(HERO_URLS, start=1):
        dst = os.path.join(ASSETS_HERO, f'hero-{i}.jpg')
        jobs.append((url, dst))
    # Projects
    for pid, urls in image_urls.items():
        for i, url in enumerate(urls, start=1):
            dst = os.path.join(ASSETS_PROJECTS, pid, f'{pid}-{i:02d}.jpg')
            jobs.append((url, dst))
    return jobs


def download(job):
    url, dst = job
    if os.path.exists(dst) and os.path.getsize(dst) > 0:
        return ('cache', url, dst)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    try:
        req = urllib.request.Request(
            url,
            headers={
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                'Referer': 'https://www.paolocappello.com/',
            },
        )
        with urllib.request.urlopen(req, timeout=30) as resp, open(dst, 'wb') as out:
            out.write(resp.read())
        size = os.path.getsize(dst)
        return ('ok', url, dst, size)
    except Exception as e:
        if os.path.exists(dst):
            os.remove(dst)
        return ('err', url, dst, str(e))


def main():
    image_urls = parse_image_urls()
    jobs = build_jobs(image_urls)
    print(f'[downloads] {len(jobs)} files to fetch')
    ok = err = cache = total_bytes = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as ex:
        for res in ex.map(download, jobs):
            tag = res[0]
            if tag == 'ok':
                ok += 1
                total_bytes += res[3]
            elif tag == 'cache':
                cache += 1
            else:
                err += 1
                print(f'  FAIL {res[1]} -> {res[2]}: {res[3]}')
    print(f'[downloads] ok={ok}  cached={cache}  failed={err}  bytes={total_bytes//1024} KB')
    return 0 if err == 0 else 1


if __name__ == '__main__':
    sys.exit(main())
