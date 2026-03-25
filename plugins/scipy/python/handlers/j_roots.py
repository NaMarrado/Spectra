from scipy.special import j_roots


def handle_j_roots(params, inputs, request_id):
    n = int(params['n'])
    alpha = float(params['alpha'])
    beta = float(params['beta'])
    roots, weights = j_roots(n, alpha, beta)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
