import numpy as np
from scipy.fft import ifht

def handle_ifht(params, inputs, request_id):
    data = inputs.get('data', {})
    A = np.array(data.get('data', []))
    dln = params.get('dln', 0.0)
    mu = params.get('mu', 0.0)
    offset = params.get('offset', 0.0)
    result = ifht(A, dln=dln, mu=mu, offset=offset)
    return {'result': {'data': np.real(result).tolist(), 'data_imag': np.imag(result).tolist(), 'shape': list(result.shape)}}
