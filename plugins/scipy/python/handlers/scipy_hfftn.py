import numpy as np
from scipy.fft import hfftn

def handle_hfftn(params, inputs, request_id):
    data = inputs.get('data', {})
    x = np.array(data.get('data', []))
    result = hfftn(x)
    return {'result': {'data': np.real(result).tolist(), 'data_imag': np.imag(result).tolist(), 'shape': list(result.shape)}}
