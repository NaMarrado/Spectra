import numpy as np
from scipy.ndimage import generic_gradient_magnitude, sobel

def handle_ndimage_generic_gradient_magnitude(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))
    result = generic_gradient_magnitude(arr, sobel)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
