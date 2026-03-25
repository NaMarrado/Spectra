import numpy as np
from scipy.fft import ifft2

def handle_ifft2(params, inputs, request_id):
    data = inputs.get('data', {})
    x = np.array(data.get('data', []))
    result = ifft2(x)
    return {'result': {'data': np.real(result).tolist(), 'data_imag': np.imag(result).tolist(), 'shape': list(result.shape)}}
