import numpy as np
from scipy.ndimage import percentile_filter

def handle_ndimage_percentile_filter(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))
    percentile = params.get('percentile', 50)
    size = params.get('size', 3)
    result = percentile_filter(arr, percentile=percentile, size=size)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
