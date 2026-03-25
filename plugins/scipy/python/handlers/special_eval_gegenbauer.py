from scipy.special import eval_gegenbauer


def handle_special_eval_gegenbauer(params, inputs, request_id):
    n = int(params['n'])
    alpha = float(params['alpha'])
    x = float(params['x'])
    return {'result': {'value': float(eval_gegenbauer(n, alpha, x))}}
