import pickle, json, base64, numpy as np
p = pickle.load(open('pesi.pkl', 'rb')); v = json.load(open('vocab.json', encoding='utf8')); D = p['te'].shape[1]
T = [('te', p['te']), ('pe', p['pe'])] + [(k + str(i), b[k].reshape(-1, b[k].shape[-1]) if b[k].ndim > 1 else b[k][None]) for i, b in enumerate(p['b']) for k in ('q', 'o', 'u', 'd', 'n1', 'n2')] + [('nf', p['nf'][None])]
q, s = [], []
for n, m in T: m = np.asarray(m, np.float32); c = np.abs(m).max(1, keepdims=True) / 127 + 1e-12; q.append(np.round(m / c).astype(np.int8).tobytes()); s.append(c.astype(np.float32).tobytes())
b = b''.join(q); pad = (-len(b)) % 4; b += b'\0' * pad
meta = dict(D=D, L=len(p['b']), H=5, C=p['pe'].shape[0], bytes=len(b), shapes=[[n, *np.asarray(m).shape] for n, m in T], **v)
open('../app/zero-dati.js', 'w', encoding='utf8').write('// Pesi di SOUL Zero, imparati da zero. Vedi zero/ per i testi e l\'addestramento.\nexport const META = ' + json.dumps(meta, ensure_ascii=False) + ';\nexport const DATA = "' + base64.b64encode(b + b''.join(s)).decode() + '";\n'); print(len(b) // 1000, 'KB')
