import numpy as np
from scipy.ndimage import fourier_shift

def handle_ndimage_fourier_shift(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []), dtype=complex)
    shift_json = params.get('shift_json', [0])
    shift = np.array(shift_json)
    result = fourier_shift(arr, shift=shift)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
