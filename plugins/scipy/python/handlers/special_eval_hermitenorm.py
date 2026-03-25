from scipy.special import eval_hermitenorm


def handle_special_eval_hermitenorm(params, inputs, request_id):
    n = int(params['n'])
    x = float(params['x'])
    return {'result': {'value': float(eval_hermitenorm(n, x))}}
