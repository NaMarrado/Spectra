from scipy.special import roots_chebys


def handle_roots_chebys(params, inputs, request_id):
    n = int(params['n'])
    roots, weights = roots_chebys(n)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
