from scipy.special import hermite


def handle_special_hermite_poly(params, inputs, request_id):
    n = int(params['n'])
    poly = hermite(n)
    return {'result': {'coefficients': poly.coef.tolist(), 'degree': int(n)}}
