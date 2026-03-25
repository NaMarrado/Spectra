from scipy.special import sh_legendre


def handle_special_sh_legendre_poly(params, inputs, request_id):
    n = int(params['n'])
    poly = sh_legendre(n)
    return {'result': {'coefficients': poly.coef.tolist(), 'degree': int(n)}}
