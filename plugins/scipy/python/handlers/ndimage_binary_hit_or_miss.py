import numpy as np
from scipy.ndimage import binary_hit_or_miss

def handle_ndimage_binary_hit_or_miss(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []), dtype=bool)

    structure1_input = inputs.get('structure1', {})
    structure1 = np.array(structure1_input.get('data', []), dtype=bool)

    structure2_input = inputs.get('structure2', {})
    structure2 = np.array(structure2_input.get('data', []), dtype=bool)

    result = binary_hit_or_miss(arr, structure1=structure1, structure2=structure2)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
