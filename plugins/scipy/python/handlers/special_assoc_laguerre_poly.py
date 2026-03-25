from scipy.special import assoc_laguerre


def handle_special_assoc_laguerre_poly(params, inputs, request_id):
    n = int(params['n'])
    m = float(params['m'])
    poly = assoc_laguerre(n, m)
    return {'result': {'coefficients': poly.coef.tolist(), 'degree': int(n)}}
