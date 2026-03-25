from scipy.special import he_roots


def handle_he_roots(params, inputs, request_id):
    n = int(params['n'])
    roots, weights = he_roots(n)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
