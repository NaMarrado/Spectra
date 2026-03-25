from scipy.special import legendre


def handle_special_legendre_poly(params, inputs, request_id):
    n = int(params['n'])
    poly = legendre(n)
    return {'result': {'coefficients': poly.coef.tolist(), 'degree': int(n)}}
