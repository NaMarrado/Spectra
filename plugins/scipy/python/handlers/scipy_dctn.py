import numpy as np
from scipy.fft import dctn

def handle_dctn(params, inputs, request_id):
    data = inputs.get('data', {})
    x = np.array(data.get('data', []))
    dct_type = params.get('type', 2)
    norm = params.get('norm', None)
    result = dctn(x, type=dct_type, norm=norm)
    return {'result': {'data': np.real(result).tolist(), 'data_imag': np.imag(result).tolist(), 'shape': list(result.shape)}}
