"""Offline inventory, passive-SVG, metadata and proposed image-budget gate."""
from pathlib import Path
import hashlib
import json
import struct
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[3]
BASE = Path(__file__).resolve().parent
TAGS = {'svg', 'g', 'rect', 'line', 'text', 'title', 'desc'}
ATTRS = {'width', 'height', 'viewBox', 'role', 'aria-labelledby', 'id', 'x', 'y', 'x1', 'x2', 'y1', 'y2', 'rx', 'fill', 'stroke', 'stroke-width', 'font-family', 'font-size'}

def svg_dimensions(data):
    assert b'<!' not in data and b'<?' not in data, 'SVG declarations/entities forbidden'
    tree = ET.fromstring(data)
    for node in tree.iter():
        assert node.tag.startswith('{http://www.w3.org/2000/svg}'), 'Unexpected namespace'
        assert node.tag.split('}')[1] in TAGS, 'Active/unreviewed SVG element'
        assert set(node.attrib) <= ATTRS, 'Active/unreviewed SVG attribute'
        for value in node.attrib.values():
            assert not any(s in value.lower() for s in ['url(', 'http:', 'https:', 'data:', 'javascript:']), 'SVG reference'
    assert tree.tag.endswith('}svg')
    return int(tree.attrib['width']), int(tree.attrib['height'])

def webp_dimensions(data):
    assert data[:4] == b'RIFF' and data[8:12] == b'WEBP'
    assert struct.unpack_from('<I', data, 4)[0] + 8 == len(data), 'RIFF length'
    pos, dimensions = 12, None
    while pos < len(data):
        tag, length = data[pos:pos+4], struct.unpack_from('<I', data, pos+4)[0]
        assert tag in {b'VP8L', b'VP8X', b'ALPH', b'VP8 '}, 'Metadata/unknown WebP chunk'
        if tag == b'VP8L':
            assert data[pos+8] == 0x2f
            bits = struct.unpack_from('<I', data, pos+9)[0]
            dimensions = (1 + (bits & 0x3fff), 1 + ((bits >> 14) & 0x3fff))
        pos += 8 + length + (length % 2)
    assert pos == len(data) and dimensions, 'Expected lossless WebP'
    return dimensions

def audit():
    catalog = json.loads((BASE / 'asset-inventory.json').read_text())
    assets = catalog['assets']
    assert {a['path'] for a in assets} == {str(p.relative_to(ROOT)) for p in (BASE/'assets').iterdir()}, 'Uninventoried file'
    for asset in assets:
        data = (ROOT / asset['path']).read_bytes()
        assert hashlib.sha256(data).hexdigest() == asset['sha256'], 'Hash drift'
        assert len(data) == asset['bytes'], 'Size drift'
        dimensions = svg_dimensions(data) if asset['path'].endswith('.svg') else webp_dimensions(data)
        assert dimensions == (asset['width'], asset['height']), 'Dimensions drift'
        assert all(asset['review'].values()) and asset['rights'] and asset['source'] and asset['claims']
        assert asset['allowedRoutes'] and asset['alt']['en'] and asset['alt']['pl'] and asset['caption']['en'] and asset['caption']['pl']
        if asset['detail'] or asset['group'] == 'storage':
            assert '/' not in asset['allowedRoutes'] and '/pl/' not in asset['allowedRoutes']
    records = json.loads((BASE / 'capture-record.json').read_text())
    for record in records:
        assert record['externalRequests'] == 0
        if record['main']:
            item = next(a for a in assets if a['path'].endswith('/' + record['main']))
            assert (item['width'], item['height']) == (record['crop']['width'], record['crop']['height']), 'Capture crop drift'
        if record['detail']:
            item = next(a for a in assets if a['path'].endswith('/' + record['detail']))
            assert item['width'] == record['viewport']['width'], 'Capture viewport drift'
    # Conservative raw-byte image costs (no reliance on HTTP gzip for images).
    # One main visual per block; full screenshots and storage are detail-only.
    for locale in ['en', 'pl']:
        for variant in ['desktop', 'mobile']:
            selected = [a for a in assets if not a['detail'] and a['group'] != 'storage' and a['variant'] == variant and a['locale'] in {locale, 'en-source-ui'}]
            total = sum(a['bytes'] for a in selected)
            assert len(selected) == 5
            assert total <= catalog['budgets']['homeImages']
            assert max(a['bytes'] for a in selected) <= catalog['budgets']['firstVisibleImage']
            print(f'{locale} {variant}: {total:,} image bytes; largest {max(a["bytes"] for a in selected):,}')
    print(f'{len(assets)} assets: hashes, dimensions, rights fields, passive SVG and metadata pass')

if __name__ == '__main__':
    audit()
