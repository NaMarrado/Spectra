from scipy.special import eval_sh_chebyt


def handle_special_eval_sh_chebyt(params, inputs, request_id):
    n = int(params['n'])
    x = float(params['x'])
    return {'result': {'value': float(eval_sh_chebyt(n, x))}}
