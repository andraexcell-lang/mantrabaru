from docx import Document
for nama in ['docs/live-capture/live-word-09dbb143.docx', 'docs/live-capture/_replika-word.docx']:
    try:
        d = Document(nama)
    except Exception as e:
        print(nama, 'ERR', e); continue
    print('=====', nama)
    for i, p in enumerate(d.paragraphs[:16]):
        t = p.text.strip()
        if t:
            print(i, repr(t.encode('ascii', 'replace').decode()))
