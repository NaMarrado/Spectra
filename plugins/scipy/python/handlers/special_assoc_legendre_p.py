from scipy.special import assoc_legendre


def handle_special_assoc_legendre_p(params, inputs, request_id):
    n = int(params['n'])
    m = int(params['m'])
    z = float(params['z'])
    value = float(assoc_legendre(n, m, z))
    return {'result': {'value': value}}
