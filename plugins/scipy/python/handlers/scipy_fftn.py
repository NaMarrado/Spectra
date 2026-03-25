import numpy as np
from scipy.fft import fftn

def handle_fftn(params, inputs, request_id):
    data = inputs.get('data', {})
    x = np.array(data.get('data', []))
    result = fftn(x)
    return {'result': {'data': np.real(result).tolist(), 'data_imag': np.imag(result).tolist(), 'shape': list(result.shape)}}
