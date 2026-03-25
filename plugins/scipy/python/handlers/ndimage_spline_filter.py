import numpy as np
from scipy.ndimage import spline_filter

def handle_ndimage_spline_filter(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))
    order = params.get('order', 3)
    result = spline_filter(arr, order=order)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
