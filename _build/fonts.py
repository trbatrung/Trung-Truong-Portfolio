# python3 fonts.py: downloads the site's Google Fonts (all open-licensed) into fonts/, and writes fonts/fonts.css.
import re, subprocess, os
here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(here, '..', 'fonts'); os.makedirs(out, exist_ok=True)
URL = 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500&family=Newsreader:opsz,wght@6..72,500&family=IBM+Plex+Mono:wght@400;500;600&family=Space+Grotesk:wght@300;400;500;600;700&display=swap'
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36'
get = lambda u: subprocess.run(['curl', '-fsSL', '-m', '30', '-A', UA, u], check=True, capture_output=True).stdout
css, names, rules = get(URL).decode(), {}, []
for sub, body in re.findall(r'/\* ([\w-]+) \*/\s*@font-face \{(.*?)\}', css, re.S):
    if sub not in ('latin', 'latin-ext', 'vietnamese'): continue
    f = dict(re.findall(r'([\w-]+):\s*([^;]+);', body)); url = re.search(r'url\(([^)]+)\)', f['src']).group(1)
    fam, st = f['font-family'].strip("'"), f['font-style']
    if url not in names:
        base = fam.lower().replace(' ', '-') + ('-italic' if st == 'italic' else '') + '-' + sub; n, i = base, f['font-weight']
        if n + '.woff2' in names.values(): n = f'{base}-{i}'
        names[url] = n + '.woff2'; open(os.path.join(out, names[url]), 'wb').write(get(url))
    rules.append([fam, st, f['font-weight'], names[url], f['unicode-range'].strip()])
# weights that share one variable file become one rule
merged = {}
for fam, st, w, n, ur in rules: merged.setdefault((fam, st, n, ur), []).append(int(w))
open(os.path.join(out, 'fonts.css'), 'w').write(''.join(
    f"@font-face{{font-family:'{fam}';font-style:{st};font-weight:{min(w)}{' ' + str(max(w)) if len(w) > 1 else ''};font-display:swap;src:url({n}) format('woff2');unicode-range:{ur.replace(', ', ',')}}}\n" for (fam, st, n, ur), w in merged.items()))
