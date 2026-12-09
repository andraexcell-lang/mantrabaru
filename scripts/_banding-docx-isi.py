# Banding isi DOCX: abaikan paragraf TOC replika (live menyimpannya di <w:sdt>).
import difflib, re
import docx

def teks(path, buang_toc=False):
    d = docx.Document(path)
    out = []
    for p in d.paragraphs:
        nm = (p.style.name or '').lower() if p.style is not None else ''
        if buang_toc and (nm.startswith('toc') or nm == 'table of figures'):
            continue
        t = p.text.strip()
        if t:
            out.append(t)
    return out

L = teks('docs/live-capture/live-word-09dbb143.docx')
R = teks('docs/live-capture/_replika-word.docx', buang_toc=True)
print('paragraf berisi: live', len(L), '| replika (tanpa TOC)', len(R))
sm = difflib.SequenceMatcher(None, L, R, autojunk=False)
print('rasio kemiripan:', round(sm.ratio(), 4))
ops = [o for o in sm.get_opcodes() if o[0] != 'equal']
print('jumlah blok beda:', len(ops))
for tag, i1, i2, j1, j2 in ops[:20]:
    print(f'-- {tag}: live[{i1}:{i2}] replika[{j1}:{j2}]')
    for t in L[i1:i2][:3]:
        print('   L-', repr(t[:100]))
    for t in R[j1:j2][:3]:
        print('   R+', repr(t[:100]))