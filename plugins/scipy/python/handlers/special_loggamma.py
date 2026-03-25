import numpy as np
from scipy.special import loggamma


def handle_special_loggamma(params, inputs, request_id):
    z = complex(params.get('z', 1.0+0j))
    result = loggamma(z)
    return {'result': {'value_real': float(np.real(result)), 'value_imag': float(np.imag(result))}}
