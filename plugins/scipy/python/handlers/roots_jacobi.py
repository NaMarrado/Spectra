from scipy.special import roots_jacobi


def handle_roots_jacobi(params, inputs, request_id):
    n = int(params['n'])
    alpha = float(params['alpha'])
    beta = float(params['beta'])
    roots, weights = roots_jacobi(n, alpha, beta)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
