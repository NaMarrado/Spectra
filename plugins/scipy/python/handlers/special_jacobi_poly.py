from scipy.special import jacobi


def handle_special_jacobi_poly(params, inputs, request_id):
    n = int(params['n'])
    alpha = float(params['alpha'])
    beta = float(params['beta'])
    poly = jacobi(n, alpha, beta)
    return {'result': {'coefficients': poly.coef.tolist(), 'degree': int(n)}}
