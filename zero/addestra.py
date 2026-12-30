# La rete, scritta da zero: transformer a 4 strati. I pesi partono da numeri casuali.
import json, time, sys, pickle, os, numpy as np, jax, jax.numpy as jnp, optax
V = len(json.load(open('vocab.json'))['vocab']); D, L, H, C = 160, 4, 5, 192
Z = np.load('token.npz'); ids, wt = Z['ids'], Z['w']; key = jax.random.PRNGKey(31)
def init(key):
    k = iter(jax.random.split(key, 40)); n = lambda s, v=.02: jax.random.normal(next(k), s) * v
    return {'te': n((V, D)), 'pe': n((C, D)), 'b': [{'q': n((D, 3 * D)), 'o': n((D, D), .02 / (2 * L) ** .5), 'u': n((D, 4 * D)), 'd': n((4 * D, D), .02 / (2 * L) ** .5), 'n1': jnp.ones(D), 'n2': jnp.ones(D)} for _ in range(L)], 'nf': jnp.ones(D)}
rms = lambda x, g: x * g / jnp.sqrt((x * x).mean(-1, keepdims=True) + 1e-6)
mask = jnp.tril(jnp.ones((C, C), bool))
def fwd(p, t, key=None):
    B, T = t.shape; x = p['te'][t] + p['pe'][:T]; ks = jax.random.split(key, L * 2) if key is not None else None
    drop = lambda y, i: y if ks is None else y * jax.random.bernoulli(ks[i], .95, y.shape) / .95
    for i, b in enumerate(p['b']):
        q, k, v = jnp.split(rms(x, b['n1']) @ b['q'], 3, -1); f = lambda z: z.reshape(B, T, H, D // H).transpose(0, 2, 1, 3); q, k, v = f(q), f(k), f(v)
        a = jax.nn.softmax(jnp.where(mask[:T, :T], q @ k.transpose(0, 1, 3, 2) / (D // H) ** .5, -1e9), -1); x = x + drop((a @ v).transpose(0, 2, 1, 3).reshape(B, T, D) @ b['o'], 2 * i)
        x = x + drop(jax.nn.relu(rms(x, b['n2']) @ b['u']) @ b['d'], 2 * i + 1)
    return rms(x, p['nf']) @ p['te'].T
def loss(p, t, w, key):
    l = optax.softmax_cross_entropy_with_integer_labels(fwd(p, t[:, :-1], key), t[:, 1:]); m = w[:, 1:]; return (l * m).sum() / m.sum()
if __name__ == '__main__':
    N = int(sys.argv[1]); BS = 28; sched = optax.warmup_cosine_decay_schedule(0, 3e-3, 150, N, 1e-4); opt = optax.chain(optax.clip_by_global_norm(1.), optax.adamw(sched, b2=.98, weight_decay=.03))
    p = init(key); s = opt.init(p); print('numeri da imparare:', sum(x.size for x in jax.tree.leaves(p)), flush=True)
    @jax.jit
    def step(p, s, t, w, k): l, g = jax.value_and_grad(loss)(p, t, w, k); u, s = opt.update(g, s, p); return optax.apply_updates(p, u), s, l
    r = np.random.default_rng(3); t0 = time.time(); av = None
    for i in range(N):
        o = r.integers(0, len(ids) - C - 1, BS); key, k = jax.random.split(key); p, s, l = step(p, s, np.stack([ids[j:j+C+1] for j in o]), np.stack([wt[j:j+C+1] for j in o]), k)
        if i % 100 == 0 or i == N - 1: l = float(l); print(f'passo {i} errore {l:.3f} tempo {time.time()-t0:.0f}s', flush=True)
        if i % 500 == 499 or i == N - 1: pickle.dump(jax.tree.map(np.asarray, p), open('pesi.tmp', 'wb')); os.replace('pesi.tmp', 'pesi.pkl')
