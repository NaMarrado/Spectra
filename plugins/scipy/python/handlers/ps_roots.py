from scipy.special import ps_roots


def handle_ps_roots(params, inputs, request_id):
    n = int(params['n'])
    p = float(params['p'])
    q = float(params['q'])
    roots, weights = ps_roots(n, p, q)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
