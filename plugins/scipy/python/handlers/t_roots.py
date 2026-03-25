from scipy.special import t_roots


def handle_t_roots(params, inputs, request_id):
    n = int(params['n'])
    roots, weights = t_roots(n)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
