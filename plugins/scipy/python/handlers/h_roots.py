from scipy.special import h_roots


def handle_h_roots(params, inputs, request_id):
    n = int(params['n'])
    roots, weights = h_roots(n)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
