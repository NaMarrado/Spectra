from scipy.special import roots_chebyt


def handle_roots_chebyt(params, inputs, request_id):
    n = int(params['n'])
    roots, weights = roots_chebyt(n)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
