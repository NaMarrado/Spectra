from scipy.special import roots_chebyu


def handle_roots_chebyu(params, inputs, request_id):
    n = int(params['n'])
    roots, weights = roots_chebyu(n)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
