from scipy.special import c_roots


def handle_c_roots(params, inputs, request_id):
    n = int(params['n'])
    roots, weights = c_roots(n)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
