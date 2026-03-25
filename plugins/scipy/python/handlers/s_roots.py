from scipy.special import s_roots


def handle_s_roots(params, inputs, request_id):
    n = int(params['n'])
    roots, weights = s_roots(n)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
