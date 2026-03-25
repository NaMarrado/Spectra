import numpy as np
from scipy.ndimage import generic_filter

def handle_ndimage_generic_filter(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))
    size = params.get('size', 3)
    func_name = params.get('function', 'mean')

    func_map = {
        'mean': np.mean,
        'median': np.median,
        'std': np.std,
        'min': np.min,
        'max': np.max
    }

    func = func_map.get(func_name, np.mean)
    result = generic_filter(arr, func, size=size)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
