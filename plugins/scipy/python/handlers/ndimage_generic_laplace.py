import numpy as np
from scipy.ndimage import generic_laplace, laplace

def handle_ndimage_generic_laplace(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))
    result = generic_laplace(arr, laplace)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
