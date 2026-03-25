from scipy.special import eval_chebyc


def handle_special_eval_chebyc(params, inputs, request_id):
    n = int(params['n'])
    x = float(params['x'])
    return {'result': {'value': float(eval_chebyc(n, x))}}
