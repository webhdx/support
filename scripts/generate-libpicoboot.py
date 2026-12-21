"""Generate the libpicoboot reference from a PicoBoot checkout."""

import json
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
API = 'gc/picoboot-v2/libpicoboot/api'
OUT = ROOT / 'docs' / API


def convert(page, name, title):
    text = page.read_text()
    slug = API if name == 'index' else f'{API}/{name}'
    text = re.sub(r'^slug: .*', f'title: {title}\nslug: /{slug}', text, flags=re.M)
    # Source listings are not published. Keep their file names and line numbers.
    text = re.sub(r'<a href="/docs/api/files/[^"]+">(.*?)</a>', r'\1', text)
    text = text.replace('/docs/api/groups/picoboot-', f'/{API}/')
    text = text.replace('/docs/api/structs/', f'/{API}/').replace('/#', '#')
    # Adapt the generator's HTML and heading IDs to MDX and Docusaurus v4.
    text = text.replace(' class=', ' className=').replace('valign=', 'vAlign=').replace('colspan=', 'colSpan=')
    text = text.replace('>#include &lt;', '>\n&#35;include &lt;picoboot/')
    text = text.replace('className="doxyVerbatim">', 'className="doxyVerbatim">\n')
    text = text.replace('\\</span>', '&#92;</span>')
    text = re.sub(r'\{(?!#)', '&#123;', text).replace('{#', r'\{#')
    return text.replace('# WiFi\n', '# Wi-Fi\n').rstrip() + '\n'


def generate(source, work):
    shutil.copytree(source / 'libpicoboot/include', work / 'include')
    subprocess.run(['doxygen', '-'], cwd=work, check=True, text=True, input="""\
PROJECT_NAME = libpicoboot
INPUT = include
RECURSIVE = YES
OUTPUT_DIRECTORY = doxygen
GENERATE_XML = YES
GENERATE_HTML = NO
GENERATE_LATEX = NO
QUIET = YES
""")
    subprocess.run(['doxygen2docusaurus'], cwd=work, check=True)
    docs = work / 'docs/api'
    pages = {'index': convert(docs / 'groups/picoboot.md', 'index', 'libpicoboot API')}
    items = []
    for path in sorted((work / 'doxygen/xml').glob('group__picoboot__*.xml')):
        group = ET.parse(path).find('compounddef')
        name = group.findtext('compoundname').removeprefix('picoboot_')
        title = group.findtext('title').replace('WiFi', 'Wi-Fi')
        pages[name] = convert(docs / f'groups/picoboot-{name}.md', name, title)
        children = []
        for struct in group.findall('innerclass'):
            key = struct.text.replace('_', '-')
            pages[key] = convert(docs / f'structs/{key}.md', key, struct.text)
            children.append(f'{API}/{key}')
        doc = f'{API}/{name}'
        items.append({'type': 'category', 'label': title, 'link': {'type': 'doc', 'id': doc},
                      'items': children} if children else doc)

    OUT.mkdir(parents=True, exist_ok=True)
    for name, text in pages.items():
        (OUT / f'{name}.md').write_text(text)
    for old in OUT.glob('*.md'):
        if old.stem not in pages and 'Automatically generated via doxygen2docusaurus' in old.read_text():
            old.unlink()
    (OUT.parent / 'sidebar.json').write_text(json.dumps(items, indent=2) + '\n')


with tempfile.TemporaryDirectory() as tmp:
    generate(Path(sys.argv[1]), Path(tmp))
