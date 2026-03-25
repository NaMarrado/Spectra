from scipy.special import eval_sh_jacobi


def handle_special_eval_sh_jacobi(params, inputs, request_id):
    n = int(params['n'])
    p = float(params['p'])
    q = float(params['q'])
    x = float(params['x'])
    return {'result': {'value': float(eval_sh_jacobi(n, p, q, x))}}
