from scipy.special import js_roots


def handle_js_roots(params, inputs, request_id):
    n = int(params['n'])
    alpha = float(params['alpha'])
    beta = float(params['beta'])
    roots, weights = js_roots(n, alpha, beta)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
