from scipy.special import eval_laguerre


def handle_special_eval_laguerre(params, inputs, request_id):
    n = int(params['n'])
    x = float(params['x'])
    return {'result': {'value': float(eval_laguerre(n, x))}}
