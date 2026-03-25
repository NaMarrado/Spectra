import numpy as np
from scipy.ndimage import value_indices

def handle_ndimage_value_indices(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))

    result_dict = value_indices(arr)

    indices_dict = {}
    for key, val in result_dict.items():
        indices_dict[str(key)] = val.tolist() if isinstance(val, np.ndarray) else val

    return {
        'result': {
            'indices': indices_dict
        }
    }
