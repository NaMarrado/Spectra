import numpy as np
from scipy.ndimage import fourier_uniform

def handle_ndimage_fourier_uniform(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []), dtype=complex)
    size = params.get('size', 3)
    result = fourier_uniform(arr, size=size)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
