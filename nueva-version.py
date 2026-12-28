"""Tras cambiar cualquier archivo: python3 nueva-version.py, commit, y push a main y a gh-pages (git push origin main main:gh-pages)."""
import hashlib,json,pathlib
d=pathlib.Path(__file__).parent;vieja=json.loads((d/'version.json').read_text())['v']
no={'version.json','instalable.js','sw.js','nueva-version.py','README.md'}
F=sorted(p for p in d.rglob('*') if p.is_file() and '.git' not in p.parts and p.name not in no)
nueva=hashlib.sha256(b''.join(p.read_bytes() for p in F)).hexdigest()[:12]
for n in('version.json','instalable.js','sw.js'):
    p=d/n;t=p.read_text();assert vieja in t,n;p.write_text(t.replace(vieja,nueva))
print(vieja,'->',nueva)
