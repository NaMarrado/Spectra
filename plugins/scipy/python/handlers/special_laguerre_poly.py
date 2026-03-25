from scipy.special import laguerre


def handle_special_laguerre_poly(params, inputs, request_id):
    n = int(params['n'])
    poly = laguerre(n)
    return {'result': {'coefficients': poly.coef.tolist(), 'degree': int(n)}}
