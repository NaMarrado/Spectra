import numpy as np
from scipy.ndimage import rank_filter

def handle_ndimage_rank_filter(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))
    rank = params.get('rank', 0)
    size = params.get('size', 3)
    result = rank_filter(arr, rank=rank, size=size)
    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
