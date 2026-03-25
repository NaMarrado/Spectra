from scipy.special import eval_jacobi


def handle_special_eval_jacobi(params, inputs, request_id):
    n = int(params['n'])
    alpha = float(params['alpha'])
    beta = float(params['beta'])
    x = float(params['x'])
    return {'result': {'value': float(eval_jacobi(n, alpha, beta, x))}}
