import numpy as np
from scipy.ndimage import prewitt

def handle_ndimage_prewitt(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))
    axis = params.get('axis', 0)
    result = prewitt(arr, axis=axis)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
