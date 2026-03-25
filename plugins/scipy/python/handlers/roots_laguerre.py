from scipy.special import roots_laguerre


def handle_roots_laguerre(params, inputs, request_id):
    n = int(params['n'])
    roots, weights = roots_laguerre(n)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
