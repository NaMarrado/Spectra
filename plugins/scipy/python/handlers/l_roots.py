from scipy.special import l_roots


def handle_l_roots(params, inputs, request_id):
    n = int(params['n'])
    roots, weights = l_roots(n)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
