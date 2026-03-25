import numpy as np
from scipy.ndimage import correlate1d

def handle_ndimage_correlate1d(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))
    weights = inputs.get('weights', {})
    weights_arr = np.array(weights.get('data', []))
    axis = params.get('axis', 0)
    mode = params.get('mode', 'reflect')
    result = correlate1d(arr, weights_arr, axis=axis, mode=mode)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
