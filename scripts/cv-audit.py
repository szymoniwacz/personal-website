"""Local PDF normalizer/auditor. PyMuPDF is a generation-only prerequisite."""
import hashlib
import json
from pathlib import Path
import re
import sys
import fitz

source, target, locale, title = sys.argv[1:]
doc = fitz.open(source)
doc.set_metadata({'title': title, 'author': 'Szymon Iwacz', 'subject': 'Public CV / ' + locale,
                  'creator': 'Local CV print', 'producer': 'Chromium / Skia; PyMuPDF',
                  'creationDate': 'D:20261205000000Z', 'modDate': 'D:20261205000000Z'})
doc.xref_set_key(doc.pdf_catalog(), 'Lang', '(' + locale + ')')
# Suppress host clock / random trailer IDs. No paths or original browser metadata.
doc.xref_set_key(-1, 'ID', '[<0123456789ABCDEF0123456789ABCDEF><0123456789ABCDEF0123456789ABCDEF>]')
doc.save(target, garbage=4, deflate=True, no_new_id=True)
doc.close()
doc = fitz.open(target)
objects = '\n'.join(doc.xref_object(i) for i in range(1, doc.xref_length()))
assert not re.search(r'/JavaScript|/JS\b|/EmbeddedFile|/Filespec|/Launch|/OpenAction|/AA\b|/RichMedia|/SubmitForm|/AcroForm|/XFA|/GoToR|file:|/Users/|/home/|Downloads|localhost', objects, re.I)
assert doc.embfile_count() == 0
assert '/StructTreeRoot' in doc.xref_object(doc.pdf_catalog())
assert '/Marked true' in objects
assert objects.count('/Type /StructElem') > 20
assert objects.count('/S /H1') == 1 and '/S /H2' in objects and '/S /H3' in objects
assert '/S /P' in objects and '/S /Link' in objects
assert doc.xref_get_key(doc.pdf_catalog(), 'Lang')[1] == locale
links=[]
pages=[]
for i,page in enumerate(doc):
    assert abs(page.rect.width-595.28)<1 and abs(page.rect.height-841.89)<1
    assert not page.get_images()
    text=page.get_text(sort=False)
    assert text.strip() and '\ufffd' not in text
    for block in page.get_text('dict')['blocks']:
        for line in block.get('lines',[]):
            for span in line['spans']:
                x0,y0,x1,y1=span['bbox']
                assert x0>=35 and y0>=30 and x1<=page.rect.width-35 and y1<=page.rect.height-30
    for link in page.get_links():
        assert link['kind']==fitz.LINK_URI
        assert link['uri'] in ['mailto:szymon@iwacz.pl','https://www.linkedin.com/in/szymoniwacz/','https://github.com/szymoniwacz']
        links.append(link['uri'])
    pages.append(text)
assert set(links)=={'mailto:szymon@iwacz.pl','https://www.linkedin.com/in/szymoniwacz/','https://github.com/szymoniwacz'}
assert all('NotoSans' in f[3] for page in doc for f in page.get_fonts())
print(json.dumps({'sha256':hashlib.sha256(Path(target).read_bytes()).hexdigest(),'text':'\n'.join(pages),'pages':len(doc),'links':links,'title':doc.metadata['title'],'language':locale,'tagged':True,'audit':'no scripts, attachments, images, forms, remote resources or personal paths; A4 text bounds and Noto Sans embedding checked','pymupdf':fitz.VersionBind},ensure_ascii=False))
