from scipy.special import roots_legendre


def handle_roots_legendre(params, inputs, request_id):
    n = int(params['n'])
    roots, weights = roots_legendre(n)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
