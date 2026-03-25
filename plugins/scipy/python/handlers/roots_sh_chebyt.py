from scipy.special import roots_sh_chebyt


def handle_roots_sh_chebyt(params, inputs, request_id):
    n = int(params['n'])
    roots, weights = roots_sh_chebyt(n)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
