from scipy.special import roots_sh_chebyu


def handle_roots_sh_chebyu(params, inputs, request_id):
    n = int(params['n'])
    roots, weights = roots_sh_chebyu(n)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
