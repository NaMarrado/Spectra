from scipy.special import eval_hermite


def handle_special_eval_hermite(params, inputs, request_id):
    n = int(params['n'])
    x = float(params['x'])
    return {'result': {'value': float(eval_hermite(n, x))}}
