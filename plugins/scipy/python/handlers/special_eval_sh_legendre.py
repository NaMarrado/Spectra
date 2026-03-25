from scipy.special import eval_sh_legendre


def handle_special_eval_sh_legendre(params, inputs, request_id):
    n = int(params['n'])
    x = float(params['x'])
    return {'result': {'value': float(eval_sh_legendre(n, x))}}
