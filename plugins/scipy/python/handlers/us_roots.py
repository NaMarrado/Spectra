from scipy.special import us_roots


def handle_us_roots(params, inputs, request_id):
    n = int(params['n'])
    roots, weights = us_roots(n)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
