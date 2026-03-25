from scipy.special import legendre


def handle_special_legendre_p(params, inputs, request_id):
    n = int(params['n'])
    z = float(params['z'])
    value = float(legendre(n, z))
    return {'result': {'value': value}}
