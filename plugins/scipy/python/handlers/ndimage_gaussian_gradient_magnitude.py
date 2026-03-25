import numpy as np
from scipy.ndimage import gaussian_gradient_magnitude

def handle_ndimage_gaussian_gradient_magnitude(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))
    sigma = params.get('sigma', 1.0)
    result = gaussian_gradient_magnitude(arr, sigma=sigma)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
