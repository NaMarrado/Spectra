import numpy as np
from scipy.ndimage import fourier_gaussian

def handle_ndimage_fourier_gaussian(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []), dtype=complex)
    sigma = params.get('sigma', 1.0)
    result = fourier_gaussian(arr, sigma=sigma)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
