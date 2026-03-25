import numpy as np
from scipy.fft import rfft

def handle_rfft(params, inputs, request_id):
    data = inputs.get('data', {})
    x = np.array(data.get('data', []))
    result = rfft(x)
    return {'result': {'data': np.real(result).tolist(), 'data_imag': np.imag(result).tolist(), 'shape': list(result.shape)}}
