import numpy as np
from scipy.ndimage import spline_filter1d

def handle_ndimage_spline_filter1d(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))
    order = params.get('order', 3)
    axis = params.get('axis', 0)
    result = spline_filter1d(arr, order=order, axis=axis)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
