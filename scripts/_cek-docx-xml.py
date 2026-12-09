import zipfile
import xml.etree.ElementTree as ET

for p in ['docs/live-capture/_replika-word.docx', 'docs/live-capture/_replika-word-bersih.docx']:
    z = zipfile.ZipFile(p)
    bad = z.testzip()
    n = 0
    for name in z.namelist():
        if name.endswith('.xml') or name.endswith('.rels'):
            try:
                ET.fromstring(z.read(name))
                n += 1
            except Exception as e:
                print('  RUSAK', name, e)
    print(p, '| zip ok:', bad is None, '| xml valid:', n, '/', sum(1 for x in z.namelist() if x.endswith(('.xml', '.rels'))))