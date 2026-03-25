from scipy.special import sph_legendre


def handle_special_sph_legendre_p(params, inputs, request_id):
    n = int(params['n'])
    m = int(params['m'])
    theta = float(params['theta'])
    value = float(sph_legendre(n, m, theta))
    return {'result': {'value': value}}
