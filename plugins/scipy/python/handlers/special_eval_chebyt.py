from scipy.special import eval_chebyt


def handle_special_eval_chebyt(params, inputs, request_id):
    n = int(params['n'])
    x = float(params['x'])
    return {'result': {'value': float(eval_chebyt(n, x))}}
