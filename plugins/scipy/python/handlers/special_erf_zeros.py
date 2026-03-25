import numpy as np
from scipy.special import erf_zeros


def handle_special_erf_zeros(params, inputs, request_id):
    nt = int(params.get('nt', 5))
    zeros = erf_zeros(nt)
    zeros_real = [float(np.real(z)) for z in zeros]
    zeros_imag = [float(np.imag(z)) for z in zeros]
    return {'result': {'zeros_real': zeros_real, 'zeros_imag': zeros_imag}}
