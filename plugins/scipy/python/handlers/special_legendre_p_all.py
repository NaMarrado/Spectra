from scipy.special import legendre
import numpy as np


def handle_special_legendre_p_all(params, inputs, request_id):
    n = int(params['n'])
    z = float(params['z'])
    values = [float(legendre(i, z)) for i in range(n + 1)]
    return {'result': {'values': values, 'n': n}}
