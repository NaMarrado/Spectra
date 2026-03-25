from scipy.special import eval_chebys


def handle_special_eval_chebys(params, inputs, request_id):
    n = int(params['n'])
    x = float(params['x'])
    return {'result': {'value': float(eval_chebys(n, x))}}
