import numpy as np
from scipy.ndimage import fourier_ellipsoid

def handle_ndimage_fourier_ellipsoid(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []), dtype=complex)
    size = params.get('size', 3)
    result = fourier_ellipsoid(arr, size=size)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
