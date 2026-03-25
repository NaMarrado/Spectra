import numpy as np
from scipy.ndimage import sobel

def handle_ndimage_sobel(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))
    axis = params.get('axis', 0)
    result = sobel(arr, axis=axis)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
