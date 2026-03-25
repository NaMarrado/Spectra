import numpy as np
from scipy.ndimage import shift
import json

def handle_ndimage_shift(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))

    shift_json = params.get('shift_json', '[]')
    shift_vals = json.loads(shift_json)

    result = shift(arr, shift_vals)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
