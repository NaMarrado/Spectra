from scipy.special import eval_legendre


def handle_special_eval_legendre(params, inputs, request_id):
    n = int(params['n'])
    x = float(params['x'])
    return {'result': {'value': float(eval_legendre(n, x))}}
