from scipy.special import eval_chebyu


def handle_special_eval_chebyu(params, inputs, request_id):
    n = int(params['n'])
    x = float(params['x'])
    return {'result': {'value': float(eval_chebyu(n, x))}}
