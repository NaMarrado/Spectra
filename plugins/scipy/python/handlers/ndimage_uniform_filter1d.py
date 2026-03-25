import numpy as np
from scipy.ndimage import uniform_filter1d

def handle_ndimage_uniform_filter1d(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))
    size = params.get('size', 3)
    axis = params.get('axis', 0)
    result = uniform_filter1d(arr, size=size, axis=axis)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
