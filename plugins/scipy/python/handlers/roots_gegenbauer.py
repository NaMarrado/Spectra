from scipy.special import roots_gegenbauer


def handle_roots_gegenbauer(params, inputs, request_id):
    n = int(params['n'])
    alpha = float(params['alpha'])
    roots, weights = roots_gegenbauer(n, alpha)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
