import numpy as np
from scipy.fft import idstn

def handle_idstn(params, inputs, request_id):
    data = inputs.get('data', {})
    x = np.array(data.get('data', []))
    dst_type = params.get('type', 2)
    norm = params.get('norm', None)
    result = idstn(x, type=dst_type, norm=norm)
    return {'result': {'data': np.real(result).tolist(), 'data_imag': np.imag(result).tolist(), 'shape': list(result.shape)}}
