import zipfile, hashlib

def h(p):
    z = zipfile.ZipFile(p)
    o = {}
    for n in z.namelist():
        if n.startswith('word/media/'):
            b = z.read(n)
            o[hashlib.sha1(b).hexdigest()[:12] + ' ' + str(len(b))] = n
    return o

L = h('docs/live-capture/live-word-09dbb143.docx')
R = h('docs/live-capture/_replika-word.docx')
print('live media', len(L), '| replika media', len(R))
print('hash sama:', len(set(L) & set(R)))
print('hanya live :', [L[k] for k in sorted(set(L) - set(R))])
print('hanya replika:', [R[k] for k in sorted(set(R) - set(L))])