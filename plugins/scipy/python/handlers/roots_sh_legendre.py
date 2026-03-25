from scipy.special import roots_sh_legendre


def handle_roots_sh_legendre(params, inputs, request_id):
    n = int(params['n'])
    roots, weights = roots_sh_legendre(n)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
