from scipy.special import chebyc


def handle_special_chebyc_poly(params, inputs, request_id):
    n = int(params['n'])
    poly = chebyc(n)
    return {'result': {'coefficients': poly.coef.tolist(), 'degree': int(n)}}
