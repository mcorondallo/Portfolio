#!/usr/bin/env python3
"""Add (or refresh) a ?v=<content hash> on every local stylesheet and script in index.html.

Browsers keep old copies of CSS and JS for a long time, so visitors can see a mix of
old and new files after an update. A changed file gets a new hash, so it is fetched
again. Run this before committing any change to files in assets/css or assets/js:

    python3 scripts/bust-cache.py
"""
import hashlib
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INDEX = os.path.join(ROOT, 'index.html')


def bust(match):
    attr, url, rest = match.group(1), match.group(2), match.group(3)
    path = url.split('?')[0]
    full = os.path.join(ROOT, path)
    if not os.path.isfile(full):
        return match.group(0)
    with open(full, 'rb') as f:
        digest = hashlib.md5(f.read()).hexdigest()[:8]
    return '%s="%s?v=%s"%s' % (attr, path, digest, rest)


with open(INDEX, encoding='utf-8') as f:
    html = f.read()

updated = re.sub(r'(href|src)="(assets/(?:css|js)/[^"]+)"([^>]*>)', bust, html)

if updated != html:
    with open(INDEX, 'w', encoding='utf-8') as f:
        f.write(updated)
    print('index.html updated')
else:
    print('already up to date')
