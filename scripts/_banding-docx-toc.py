# Banding TOC: isi <w:sdt> live vs paragraf gaya toc replika.
import zipfile, re
import docx

with zipfile.ZipFile('docs/live-capture/live-word-09dbb143.docx') as z:
    x = z.read('word/document.xml').decode('utf8', 'ignore')
sdts = re.findall(r'<w:sdt>.*?</w:sdt>', x, re.S)
print('jumlah sdt live:', len(sdts))
for i, s in enumerate(sdts):
    ts = re.findall(r'<w:t[^>]*>([^<]*)</w:t>', s)
    print(f'-- sdt {i} ({len(ts)} potongan teks):')
    print('   ', ' | '.join(t for t in ts if t.strip())[:600])

print('\n=== replika: paragraf gaya toc/table of figures ===')
d = docx.Document('docs/live-capture/_replika-word.docx')
for p in d.paragraphs:
    nm = (p.style.name or '').lower()
    if nm.startswith('toc') or nm == 'table of figures':
        print(f'   [{p.style.name}] {p.text[:90]!r}')