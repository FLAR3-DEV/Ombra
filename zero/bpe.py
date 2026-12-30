# Vocabolario costruito da zero: parte dalle lettere e unisce le coppie piu' frequenti.
import json, re, collections, numpy as np
D = json.load(open('dialoghi.json', encoding='utf8')); SP = ['<fine>', '<tu>', '<soul>', '<?>']
PRE = re.compile(r" ?[^\W\d_]+| ?\d| ?[^\w\s]|\s+|_"); cnt = collections.Counter()
for x in D[:30000]:
    for q, a in x: cnt.update(PRE.findall(q)); cnt.update(PRE.findall(a))
words = {w: list(w) for w in cnt}; chars = sorted({c for w in words for c in w}); vocab = SP + chars; merges = []
while len(vocab) < 2048:
    pairs = collections.Counter()
    for w, p in words.items():
        for a, b in zip(p, p[1:]): pairs[a, b] += cnt[w]
    if not pairs: break
    (a, b), n = pairs.most_common(1)[0]
    if n < 20: break
    merges.append([a, b]); vocab.append(a + b)
    for w, p in words.items():
        if a in p:
            i, o = 0, []
            while i < len(p):
                if i + 1 < len(p) and p[i] == a and p[i+1] == b: o.append(a + b); i += 2
                else: o.append(p[i]); i += 1
            words[w] = o
ix = {v: i for i, v in enumerate(vocab)}; rank = {tuple(m): i for i, m in enumerate(merges)}; memo = {}
def enc(t):
    out = []
    for w in PRE.findall(t):
        if w not in memo:
            p = list(w)
            while len(p) > 1:
                k = min(range(len(p) - 1), key=lambda i: rank.get((p[i], p[i+1]), 1e9))
                if (p[k], p[k+1]) not in rank: break
                p[k:k+2] = [p[k] + p[k+1]]
            memo[w] = [ix.get(c, 3) for c in p]
        out += memo[w]
    return out
if __name__ == '__main__':
    ids, w = [], []
    for x in D:
        ids.append(0); w.append(.3)
        for q, a in x:
            e = [1] + enc(q); ids += e; w += [.08] * len(e); e = enc(a); ids += [2] + e + [0] if False else [2] + e; w += [1.] * (len(e) + 1)
    np.savez('token.npz', ids=np.array(ids, np.int32), w=np.array(w, np.float32)); json.dump({'vocab': vocab, 'merges': merges}, open('vocab.json', 'w', encoding='utf8'), ensure_ascii=False); print(len(vocab), 'pezzi', len(ids), 'token')
