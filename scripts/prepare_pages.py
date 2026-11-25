from pathlib import Path
import html,os,re

base=os.environ['PAGES_BASE_URL'].rstrip('/')
assert base.startswith('https://'), 'GitHub Pages URL must use HTTPS'
page=Path('dist/index.html')
text=page.read_text(encoding='utf-8')
text=re.sub(r'(<meta property="og:image" content=")[^"]*(")',lambda m:m[1]+html.escape(base+'/assets/real-peg.webp',quote=True)+m[2],text)
if 'rel="canonical"' not in text:
    text=text.replace('</head>','  <link rel="canonical" href="'+html.escape(base+'/',quote=True)+'">\n</head>')
page.write_text(text,encoding='utf-8')
Path('dist/.nojekyll').touch()
print('Prepared metadata for',base)
