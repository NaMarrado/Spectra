from scipy.special import eval_sh_chebyu


def handle_special_eval_sh_chebyu(params, inputs, request_id):
    n = int(params['n'])
    x = float(params['x'])
    return {'result': {'value': float(eval_sh_chebyu(n, x))}}
