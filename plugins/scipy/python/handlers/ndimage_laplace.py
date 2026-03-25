import numpy as np
from scipy.ndimage import laplace

def handle_ndimage_laplace(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))
    result = laplace(arr)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
