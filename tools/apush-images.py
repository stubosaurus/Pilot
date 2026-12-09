#!/usr/bin/env python3
"""APUSH image pipeline (dev only; no runtime dependency).

  python3 tools/apush-images.py search   # Commons search for entries without "title" -> scratch candidates file
  python3 tools/apush-images.py fetch    # verify license from file wikitext, download, resize, write metadata
  python3 tools/apush-images.py meta     # always run after fetch: apply manifest captions, alt, creator/date/license overrides, evidence links
  python3 tools/apush-images.py place    # put "!img <id>" lines in docs/apush-drafts/u*.md (after each topic's first section); then node tools/build-guide.js apush

Manifest: tools/apush-images.json  [{id, unit, topic, q|title, caption, alt, stim?}]
Outputs:  img/apush/<id>.jpg, img/apush/credits.json, img/apush/CREDITS.md, js/data/apush/images.js
A file is used only if its license section has an allowed template; anything else is reported and skipped.
"""
import json, os, re, sys, time, io, urllib.parse, urllib.request, hashlib
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAN = os.path.join(ROOT, 'tools', 'apush-images.json')
OUT = os.path.join(ROOT, 'img', 'apush')
CACHE = os.environ.get('IMG_CACHE', '/tmp/apush-img-cache')
UA = 'PolyFiveEdu/0.1 (educational study site; low-volume)'
ALLOW = re.compile(r'^(PD-self|PD/1923|PD-old|PD-US|PD-1923|PD-1996|PD-USGov|PD-Art|PD-scan|PD-anon|PD-author|PD-because-US|PD-LOC|PD-Pre1978|Cc-zero|CC0|Cc-by-[\d.]+|Cc-by-sa-[\d.]+|Cc-by-sa-3\.0-migrated|PD-text|PD-shape|PD-ineligible|PD-heirs|PD-NASA|PD-Layout)', re.I)
DENY = re.compile(r'(non-free|fair use|copyrighted|Wikipedia-screenshot|Speedy|delete|Copyvio|No license|No permission)', re.I)

def get(url, binary=False, tries=4):
    os.makedirs(CACHE, exist_ok=True)
    key = os.path.join(CACHE, hashlib.sha1(url.encode()).hexdigest())
    if os.path.exists(key):
        d = open(key, 'rb').read(); return d if binary else d.decode('utf8', 'replace')
    for t in range(tries):
        try:
            time.sleep(3)
            d = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=40).read()
            open(key, 'wb').write(d); return d if binary else d.decode('utf8', 'replace')
        except Exception as e:
            code = getattr(e, 'code', None)
            if code == 404: return None
            time.sleep(10 * (t + 1))
    return None

def search(q):
    u = 'https://commons.wikimedia.org/w/index.php?' + urllib.parse.urlencode({'search': q, 'title': 'Special:Search', 'ns6': 1, 'fulltext': 1})
    h = get(u) or ''
    return [t for t in re.findall(r'title="(File:[^"]+)"', h) if re.search(r'\.(jpe?g|png|tiff?|gif|svg)$', t, re.I) and 'page does not exist' not in t][:6]

def clean(s):
    s = re.sub(r'\{\{\s*Creator:([^}|]+)\}\}', r'\1', s)
    s = re.sub(r'\{\{\s*(?:en|langSwitch)\s*\|\s*(?:1=)?([^{}]*)\}\}', r'\1', s)
    s = re.sub(r'\[\[(?:[^|\]]*\|)?([^\]]+)\]\]', r'\1', s)
    s = re.sub(r'\[https?://\S+ ([^\]]+)\]', r'\1', s)
    s = re.sub(r'\{\{[^{}]*\}\}', '', s); s = re.sub(r'<[^>]+>', '', s)
    return re.sub(r'\s+', ' ', s).strip(' .;,')

def field(w, name):
    m = re.search(r'\|\s*' + name + r'\s*=(.*?)(?=\n\s*\|\s*[A-Za-z_ ]+\s*=|\n\}\})', w, re.S | re.I)
    return m.group(1).strip() if m else ''

def licenses(w):
    sec = w.split('{{int:license-header}}', 1)[1] if '{{int:license-header}}' in w else w
    names = re.findall(r'\{\{\s*([^|}\n]+)', sec)
    sub = [x for g in re.findall(r'\{\{\s*(?:PD-Art|self|PD-scan)\s*\|([^}]+)', sec, re.I) for x in g.split('|')]
    return [n.strip() for n in names + sub]

def thumb(title, width):
    f = title[5:].replace(' ', '_'); h = hashlib.md5(f.encode()).hexdigest()
    q = urllib.parse.quote(f)
    base = f'https://upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/{q}'
    if f.lower().endswith(('.tif', '.tiff')): return f'https://upload.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{q}/lossy-page1-{width}px-{q}.jpg'
    return f'https://upload.wikimedia.org/wikipedia/commons/thumb/{h[0]}/{h[:2]}/{q}/{width}px-{q}' + ('.png' if f.lower().endswith(('.gif', '.svg')) else '')

def orig(title):
    f = title[5:].replace(' ', '_'); h = hashlib.md5(f.encode()).hexdigest()
    return f'https://upload.wikimedia.org/wikipedia/commons/{h[0]}/{h[:2]}/{urllib.parse.quote(f)}'

def main(cmd):
    man = json.load(open(MAN))
    if cmd == 'search':
        out = {}
        for e in man:
            if e.get('title'): continue
            out[e['id']] = search(e['q']); print(e['id'], out[e['id']][:3], flush=True)
        json.dump(out, open(os.path.join(CACHE, 'candidates.json'), 'w'), indent=1); return
    os.makedirs(OUT, exist_ok=True)
    if cmd == 'place':
        cr = json.load(open(os.path.join(OUT, 'credits.json'))); cf = os.path.join(OUT, 'charts.json')
        if os.path.exists(cf): cr.update(json.load(open(cf)))
        by = {}
        for k, v in sorted(cr.items()): by.setdefault(v['topic'], []).append(k)
        for u in range(1, 10):
            p = os.path.join(ROOT, 'docs', 'apush-drafts', f'u{u}.md'); t = re.sub(r'\n!img [\w-]+\n', '\n', open(p).read())
            t = re.sub(r'\n{3,}', '\n\n', t)
            for topic, ids in by.items():
                if int(topic.split('.')[0]) != u: continue
                m = re.search(r'\n## ' + re.escape(topic) + r' [^\n]*\n', t); s0 = m.end(); n = t.find('\n## ', s0); n = len(t) if n < 0 else n
                sec = t[s0:n]; hs = [x.start() for x in re.finditer(r'(?m)^### ', sec)]
                i = hs[1] if len(hs) > 1 else (sec.find('> [!key]') if '> [!key]' in sec else len(sec))
                t = t[:s0] + sec[:i] + ''.join(f'!img {k}\n\n' for k in ids) + sec[i:] + t[n:]
            open(p, 'w').write(t)
        print(sum(map(len, by.values())), 'placed'); return
    if cmd == 'meta':  # refresh captions/alt/topic from the manifest without network access
        cp = os.path.join(OUT, 'credits.json'); cr = json.load(open(cp)); byid = {e['id']: e for e in man}
        cr = {k: v for k, v in cr.items() if k in byid}
        for k, v in cr.items():
            e = byid[k]; v.update(caption=e['caption'], alt=e['alt'], topic=e['topic'], unit=e['unit'])
            v['ev'] = e.get('ev', '')
            if e.get('lic'): v['license'] = e['lic']
            if e.get('by'): v['author'], v['date'] = e['by'], e.get('when', '')
            if e.get('stim'): v['stim'], v['stitle'] = e['stim'], e.get('stitle', '')
            else: v.pop('stim', None)
        json.dump(cr, open(cp, 'w'), indent=1, ensure_ascii=False)
        cf = os.path.join(OUT, 'charts.json')
        if os.path.exists(cf): cr.update(json.load(open(cf)))
        write_outputs(cr); print(len(cr), 'entries'); return
    credits_path = os.path.join(OUT, 'credits.json')
    credits = json.load(open(credits_path)) if os.path.exists(credits_path) else {}
    for e in man:
        t = e.get('title')
        if not t: print('SKIP no title', e['id']); continue
        w = get('https://commons.wikimedia.org/w/index.php?' + urllib.parse.urlencode({'title': t, 'action': 'raw'}))
        if not w: print('MISSING', e['id'], t); continue
        lic = licenses(w)
        ok = [l for l in lic if ALLOW.match(l)]; bad = [l for l in lic if DENY.search(l)]
        if not ok or bad: print('LICENSE REJECT', e['id'], t, lic[:6]); continue
        img = None
        for width in (960, 500, 0):
            d = get(thumb(t, width) if width else orig(t), binary=True)
            if d and len(d) > 5000:
                try: img = Image.open(io.BytesIO(d)); img.load(); break
                except Exception: img = None
        if img is None: print('DOWNLOAD FAIL', e['id'], t); continue
        if img.mode in ('RGBA', 'LA', 'P'):  # transparent areas become white, not black
            img = img.convert('RGBA'); bg = Image.new('RGB', img.size, 'white'); bg.paste(img, mask=img.split()[3]); img = bg
        img = img.convert('RGB')
        if img.width > 900: img = img.resize((900, round(img.height * 900 / img.width)), Image.LANCZOS)
        fn = e['id'] + '.jpg'
        img.save(os.path.join(OUT, fn), 'JPEG', quality=74, optimize=True, progressive=True)
        credits[e['id']] = {
            'file': 'apush/' + fn, 'w': img.width, 'h': img.height, 'unit': e['unit'], 'topic': e['topic'],
            'caption': e['caption'], 'alt': e['alt'], 'commons': t,
            'url': 'https://commons.wikimedia.org/wiki/' + urllib.parse.quote(t.replace(' ', '_')),
            'author': clean(field(w, 'Author'))[:160] or 'Unknown', 'date': clean(field(w, 'Date'))[:60],
            'source': clean(field(w, 'Source'))[:200], 'license': ok[0],
            'loc': (re.search(r'\{\{\s*LOC(?:-image)?\s*\|\s*(?:id=)?([\w.-]+)', w, re.I) or [None, ''])[1],
            'nara': (re.search(r'\{\{\s*NARA-image(?:-full)?\s*\|\s*(?:id=)?(\d+)', w, re.I) or [None, ''])[1],
        }
        if e.get('stim'): credits[e['id']]['stim'] = e['stim']
        print('OK', e['id'], ok[0], img.width, 'x', img.height, flush=True)
    keep = {e['id'] for e in man}
    credits = {k: v for k, v in sorted(credits.items()) if k in keep}
    cf = os.path.join(OUT, 'charts.json')
    if os.path.exists(cf): credits.update(json.load(open(cf)))
    json.dump(credits, open(credits_path, 'w'), indent=1, ensure_ascii=False)
    write_outputs(credits)

def lic_label(l):
    if re.match(r'PD-USGov', l, re.I): return 'Public domain (U.S. government work)'
    if re.match(r'PD', l, re.I): return 'Public domain'
    if re.match(r'cc-zero|cc0', l, re.I): return 'CC0'
    return re.sub(r'^cc-by-sa-', 'CC BY-SA ', re.sub(r'^cc-by-', 'CC BY ', l, flags=re.I), flags=re.I)

def credit_line(c):
    if not c['commons']: return ('Original diagram by PolyFive. Based on: ' if c.get('license') == 'Original diagram' else 'Original chart by PolyFive. Data: ') + c['source'] + '.'
    parts = [c['author'], c['date']]
    src = 'Library of Congress ' + c['loc'] if c['loc'] else ('National Archives ' + c['nara'] if c['nara'] else 'via Wikimedia Commons')
    return '; '.join(p for p in parts if p) + '. ' + src + '. ' + lic_label(c['license']) + '.'

def write_outputs(credits):
    md = ['# APUSH image credits', '', 'Generated by tools/apush-images.py from each file\'s Wikimedia Commons description page (license section checked per file). Do not edit by hand.', '',
          '| Id | Image | Creator; date | Source | License | Commons page |', '|---|---|---|---|---|---|']
    for k, c in credits.items():
        src = ('LOC ' + c['loc']) if c['loc'] else ('NARA ' + c['nara']) if c['nara'] else c['source'][:80]
        if not c['commons']: md.append(f"| {k} | {c['file']} | PolyFive (original chart) | Data: {c['source']} | Original | - |"); continue
        md.append(f"| {k} | {c['commons'][5:]} | {c['author']}; {c['date']} | {src} | {lic_label(c['license'])} ({c['license']}) | {c['url']} |")
    open(os.path.join(OUT, 'CREDITS.md'), 'w').write('\n'.join(md) + '\n')
    js = {k: {'f': c['file'], 'w': c['w'], 'h': c['h'], 'u': c['unit'], 't': c['topic'], 'cap': c['caption'], 'alt': c['alt'], 'credit': credit_line(c), 'url': c['url'], 'ev': c.get('ev', '')} for k, c in credits.items()}
    stims = [(k, c) for k, c in credits.items() if c.get('stim')]
    body = '(function () {\n  const H = window.HIST;\n  H.images = ' + json.dumps(js, ensure_ascii=False, indent=1) + ';\n'
    for k, c in stims:
        body += "  H.stim({ id: %s, kind: 'image', title: %s, img: %s, alt: %s, text: %s, credit: %s, url: %s });\n" % tuple(json.dumps(x, ensure_ascii=False) for x in (c['stim'], c.get('stitle') or c['caption'].split('. ')[0], 'img/' + c['file'], c['alt'], '', credit_line(c), c['url']))
    body += '})();\n'
    open(os.path.join(ROOT, 'js', 'data', 'apush', 'images.js'), 'w').write(body)

if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else 'fetch')
