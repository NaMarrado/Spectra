from scipy.special import roots_genlaguerre


def handle_roots_genlaguerre(params, inputs, request_id):
    n = int(params['n'])
    alpha = float(params['alpha'])
    roots, weights = roots_genlaguerre(n, alpha)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
