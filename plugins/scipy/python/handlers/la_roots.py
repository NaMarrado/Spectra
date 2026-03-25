from scipy.special import la_roots


def handle_la_roots(params, inputs, request_id):
    n = int(params['n'])
    alpha = float(params['alpha'])
    roots, weights = la_roots(n, alpha)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
