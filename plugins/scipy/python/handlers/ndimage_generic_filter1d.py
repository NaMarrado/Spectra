import numpy as np
from scipy.ndimage import generic_filter1d

def handle_ndimage_generic_filter1d(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))
    size = params.get('size', 3)
    axis = params.get('axis', 0)
    func_name = params.get('function', 'mean')

    func_map = {
        'mean': np.mean,
        'median': np.median,
        'std': np.std,
        'min': np.min,
        'max': np.max
    }

    func = func_map.get(func_name, np.mean)
    result = generic_filter1d(arr, func, size=size, axis=axis)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
