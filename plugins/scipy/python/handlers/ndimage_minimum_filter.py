import numpy as np
from scipy.ndimage import minimum_filter

def handle_ndimage_minimum_filter(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))
    size = params.get('size', 3)
    result = minimum_filter(arr, size=size)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
