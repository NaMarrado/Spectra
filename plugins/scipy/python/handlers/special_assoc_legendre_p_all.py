from scipy.special import assoc_legendre


def handle_special_assoc_legendre_p_all(params, inputs, request_id):
    n = int(params['n'])
    z = float(params['z'])
    values = [float(assoc_legendre(n, m, z)) for m in range(n + 1)]
    return {'result': {'values': values, 'n': n}}
