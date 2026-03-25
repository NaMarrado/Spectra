import numpy as np
from scipy.ndimage import gaussian_filter1d

def handle_ndimage_gaussian_filter1d(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))
    sigma = params.get('sigma', 1.0)
    axis = params.get('axis', 0)
    result = gaussian_filter1d(arr, sigma=sigma, axis=axis)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
