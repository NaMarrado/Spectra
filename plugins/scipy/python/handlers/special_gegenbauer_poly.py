from scipy.special import gegenbauer


def handle_special_gegenbauer_poly(params, inputs, request_id):
    n = int(params['n'])
    alpha = float(params['alpha'])
    poly = gegenbauer(n, alpha)
    return {'result': {'coefficients': poly.coef.tolist(), 'degree': int(n)}}
