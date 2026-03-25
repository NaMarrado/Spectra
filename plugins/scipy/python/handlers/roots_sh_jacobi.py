from scipy.special import roots_sh_jacobi


def handle_roots_sh_jacobi(params, inputs, request_id):
    n = int(params['n'])
    p = float(params['p'])
    q = float(params['q'])
    roots, weights = roots_sh_jacobi(n, p, q)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
