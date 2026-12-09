#!/usr/bin/env python3
"""Materialize public navigation favicons as PNGs committed with the site."""
from concurrent.futures import ThreadPoolExecutor, as_completed
from io import BytesIO
from pathlib import Path
from html.parser import HTMLParser
import hashlib
import json
import subprocess
from urllib.parse import urlparse, urljoin

import requests
from PIL import Image, ImageDraw, ImageOps

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'assets' / 'nav-icons'
OUT.mkdir(exist_ok=True)
SNAPSHOT = '''global.window={};global.localStorage={getItem:()=>null,setItem:()=>{}};require('./content.js');require('./store.js');process.stdout.write(JSON.stringify(window.portalStore.snapshot().items.map(({id,url})=>({id,url}))));'''
items = json.loads(subprocess.check_output(['node', '-e', SNAPSHOT], cwd=ROOT, text=True))
local_icons = {
    'project-knowledge-base': ROOT / 'scripts/assets/knowledge-base-logo.png',
    'project-lexicon-studio': ROOT.parent / 'dictionary_API/assets/huanyu-wentong-favicon.png',
    'project-asset-ledger': ROOT.parent / 'PersonalAssetLedger/assets/asset-ledger-icon.png',
    'project-personal-digital-library': ROOT.parent / 'PersonalDigitalLibrary/public/icons/icon-192.png',
}

def png(data):
    with Image.open(BytesIO(data)) as source:
        source.load()
        if source.width < 16 or source.height < 16:
            raise ValueError('icon is smaller than 16 pixels')
        image = ImageOps.contain(source.convert('RGBA'), (128, 128), Image.Resampling.LANCZOS)
        canvas = Image.new('RGBA', (128, 128), (0, 0, 0, 0))
        canvas.alpha_composite(image, ((128 - image.width)//2, (128 - image.height)//2))
        output = BytesIO()
        canvas.save(output, format='PNG', optimize=True)
        return output.getvalue()

class IconLinks(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
    def handle_starttag(self, tag, attrs):
        if tag != 'link':
            return
        values = dict(attrs)
        if 'icon' in values.get('rel', '').lower():
            self.links.append(values.get('href', ''))

def download_icon(url):
    response = requests.get(url, timeout=12, headers={'User-Agent': 'Mozilla/5.0'})
    response.raise_for_status()
    if len(response.content) > 2_000_000:
        raise ValueError('icon exceeds 2 MB')
    return png(response.content)

def fetch(item):
    identifier, url = item['id'], item['url']
    target = OUT / f'{identifier}.png'
    if target.is_file():
        result = png(target.read_bytes())
        return identifier, len(result), hashlib.sha256(result).hexdigest(), 'already saved'
    if identifier == 'project-pdfline':
        subprocess.run(['python3', str(ROOT / 'scripts/build_pdfline_icon.py')], check=True)
        result = png(target.read_bytes())
        return identifier, len(result), hashlib.sha256(result).hexdigest(), 'drawn locally'
    source = local_icons.get(identifier)
    if source and source.is_file():
        result = png(source.read_bytes())
        origin = str(source)
    else:
        domain = urlparse(url).hostname
        candidates = [
            'https://www.google.com/s2/favicons?domain=' + domain + '&sz=128',
            urljoin(url, '/favicon.ico'), urljoin(url, '/favicon.png'),
            urljoin(url, '/apple-touch-icon.png'),
            'https://icons.duckduckgo.com/ip3/' + domain + '.ico',
            'https://www.google.com/s2/favicons?domain=' + domain + '&sz=64',
        ]
        try:
            page = requests.get(url, timeout=12, headers={'User-Agent': 'Mozilla/5.0'})
            if page.ok and 'html' in page.headers.get('content-type', ''):
                parser = IconLinks()
                parser.feed(page.text[:200_000])
                candidates[1:1] = [urljoin(page.url, link) for link in parser.links if link]
        except requests.RequestException:
            pass
        errors = []
        for icon_url in dict.fromkeys(candidates):
            try:
                result = download_icon(icon_url)
                origin = icon_url
                break
            except (requests.RequestException, OSError, ValueError) as exc:
                errors.append(f'{icon_url}: {str(exc)[:70]}')
        else:
            raise RuntimeError('; '.join(errors))
    target.write_bytes(result)
    return identifier, len(result), hashlib.sha256(result).hexdigest(), origin

# Fallback used only for sites added in the browser before they have an uploaded logo.
canvas = Image.new('RGBA', (128, 128), '#eaf2fb')
draw = ImageDraw.Draw(canvas)
draw.ellipse((26, 26, 102, 102), outline='#3974b4', width=8)
draw.arc((43, 26, 85, 102), 80, 280, fill='#3974b4', width=6)
draw.line((27, 64, 101, 64), fill='#3974b4', width=6)
canvas.save(OUT / 'default.png', optimize=True)

results, failures = [], []
with ThreadPoolExecutor(max_workers=4) as pool:
    futures = {pool.submit(fetch, item): item['id'] for item in items}
    for future in as_completed(futures):
        try:
            results.append(future.result())
        except Exception as exc:
            failures.append((futures[future], str(exc)))
for identifier, size, digest, origin in sorted(results):
    print(f'{identifier}: {size} bytes {digest[:12]} {origin}')
print(f'Created {len(results)}/{len(items)} navigation images. Failures: {len(failures)}')
for identifier, error in failures:
    print(f'FAILED {identifier}: {error}')
if failures:
    raise SystemExit(1)
