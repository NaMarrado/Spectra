from scipy.special import roots_hermitenorm


def handle_roots_hermitenorm(params, inputs, request_id):
    n = int(params['n'])
    roots, weights = roots_hermitenorm(n)
    return {'result': {'roots': roots.tolist(), 'weights': weights.tolist()}}
