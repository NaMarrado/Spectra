import numpy as np
from scipy.ndimage import gaussian_laplace

def handle_ndimage_gaussian_laplace(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))
    sigma = params.get('sigma', 1.0)
    result = gaussian_laplace(arr, sigma=sigma)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
