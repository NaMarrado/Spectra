from scipy.special import roots_chebyc


def handle_roots_chebyc(params, inputs, request_id):
    n = int(params['n'])
    roots, weights = roots_chebyc(n)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
