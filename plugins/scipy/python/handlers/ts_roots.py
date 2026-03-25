from scipy.special import ts_roots


def handle_ts_roots(params, inputs, request_id):
    n = int(params['n'])
    roots, weights = ts_roots(n)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
