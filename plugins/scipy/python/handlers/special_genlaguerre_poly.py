from scipy.special import genlaguerre


def handle_special_genlaguerre_poly(params, inputs, request_id):
    n = int(params['n'])
    alpha = float(params['alpha'])
    poly = genlaguerre(n, alpha)
    return {'result': {'coefficients': poly.coef.tolist(), 'degree': int(n)}}
