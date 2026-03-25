from scipy.special import roots_hermite


def handle_roots_hermite(params, inputs, request_id):
    n = int(params['n'])
    roots, weights = roots_hermite(n)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
