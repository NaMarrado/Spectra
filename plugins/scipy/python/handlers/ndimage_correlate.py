import numpy as np
from scipy.ndimage import correlate

def handle_ndimage_correlate(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))
    weights = inputs.get('weights', {})
    weights_arr = np.array(weights.get('data', []))
    mode = params.get('mode', 'reflect')
    result = correlate(arr, weights_arr, mode=mode)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
