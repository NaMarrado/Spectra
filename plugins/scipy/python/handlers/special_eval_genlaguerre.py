from scipy.special import eval_genlaguerre


def handle_special_eval_genlaguerre(params, inputs, request_id):
    n = int(params['n'])
    alpha = float(params['alpha'])
    x = float(params['x'])
    return {'result': {'value': float(eval_genlaguerre(n, alpha, x))}}
