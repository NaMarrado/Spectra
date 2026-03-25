from scipy.special import cg_roots


def handle_cg_roots(params, inputs, request_id):
    n = int(params['n'])
    alpha = float(params['alpha'])
    roots, weights = cg_roots(n, alpha)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
