import numpy as np
from scipy.ndimage import maximum_filter1d

def handle_ndimage_maximum_filter1d(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))
    size = params.get('size', 3)
    axis = params.get('axis', 0)
    result = maximum_filter1d(arr, size=size, axis=axis)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
