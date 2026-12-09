# Banding struktur DOCX live vs replika (python-docx).
import re, zipfile
import docx
from collections import Counter

def cm(v):
    return None if v is None else round(v / 360000, 2)

def ringkas(path, label):
    d = docx.Document(path)
    print('=' * 70)
    print(label, path)
    print('paragraf:', len(d.paragraphs), '| tabel:', len(d.tables), '| bagian:', len(d.sections))
    for i, s in enumerate(d.sections):
        print(f'  bagian {i}: {cm(s.page_width)}x{cm(s.page_height)} cm | margin L{cm(s.left_margin)} T{cm(s.top_margin)} R{cm(s.right_margin)} B{cm(s.bottom_margin)}')
        fxml = s.footer._element.xml
        m = re.search(r'<w:pgNumType[^/]*/>', s._sectPr.xml)
        print('    footer PAGE field:', 'PAGE' in fxml, '| pgNumType:', m.group(0) if m else '-')
    gaya = Counter((p.style.name if p.style is not None else 'None') for p in d.paragraphs)
    print('  gaya paragraf:', dict(gaya.most_common(12)))
    print('  perataan:', dict(Counter(str(p.alignment) for p in d.paragraphs).most_common(8)))
    spasi = Counter()
    for p in d.paragraphs:
        try:
            spasi[round(p.paragraph_format.line_spacing, 2) if p.paragraph_format.line_spacing else None] += 1
        except Exception:
            spasi['?'] += 1
    print('  line spacing:', dict(spasi.most_common(6)))
    with zipfile.ZipFile(path) as z:
        names = z.namelist()
        print('  zip:', len(names), '| numbering.xml:', 'word/numbering.xml' in names)
        styles = z.read('word/styles.xml').decode('utf8', 'ignore')
        dd = re.search(r'<w:docDefaults>.*?</w:docDefaults>', styles, re.S)
        if dd:
            f = re.search(r'<w:rFonts[^>]*w:ascii="([^"]+)"', dd.group(0))
            sz = re.search(r'<w:sz w:val="(\d+)"', dd.group(0))
            sp = re.search(r'<w:spacing[^>]*w:line="(\d+)"[^>]*w:lineRule="([^"]*)"', dd.group(0))
            print('  docDefaults font:', f.group(1) if f else None, '| sz:', (int(sz.group(1)) / 2 if sz else None), '| line:', sp.groups() if sp else None)
        sn = re.findall(r'<w:style [^>]*w:styleId="([^"]+)"', styles)
        print('  styleId:', sn)
        if 'word/numbering.xml' in names:
            xml = z.read('word/numbering.xml').decode('utf8', 'ignore')
            print('  abstractNum:', re.findall(r'<w:abstractNum [^>]*w:abstractNumId="(\d+)"', xml))
            print('  num->abstract:', re.findall(r'<w:num w:numId="(\d+)"[^>]*>\s*<w:abstractNumId w:val="(\d+)"', xml))
            for lv in range(9):
                print(f'   lvl {lv}:', ('<w:lvl w:ilvl="%d"' % lv) in xml)
    print('  --- 12 paragraf pertama ---')
    for i, p in enumerate(d.paragraphs[:12]):
        nm = p.style.name if p.style is not None else 'None'
        print(f'   {i:3d} [{nm}] {p.alignment} {p.text[:64]!r}')

ringkas('docs/live-capture/live-word-09dbb143.docx', 'LIVE')
ringkas('docs/live-capture/_replika-word.docx', 'REPLIKA')