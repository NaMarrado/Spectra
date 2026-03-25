from scipy.special import p_roots


def handle_p_roots(params, inputs, request_id):
    n = int(params['n'])
    roots, weights = p_roots(n)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
