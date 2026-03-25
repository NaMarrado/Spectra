from scipy.special import u_roots


def handle_u_roots(params, inputs, request_id):
    n = int(params['n'])
    roots, weights = u_roots(n)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
