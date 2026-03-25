from scipy.special import sph_legendre


def handle_special_sph_legendre_p_all(params, inputs, request_id):
    n = int(params['n'])
    theta = float(params['theta'])
    values = [float(sph_legendre(n, m, theta)) for m in range(n + 1)]
    return {'result': {'values': values, 'n': n}}
