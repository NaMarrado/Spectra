import numpy as np
from scipy.ndimage import binary_propagation

def handle_ndimage_binary_propagation(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []), dtype=bool)

    structure_input = inputs.get('structure', {})
    structure = np.array(structure_input.get('data', []), dtype=bool)

    mask_input = inputs.get('mask', {})
    mask = np.array(mask_input.get('data', []), dtype=bool)

    result = binary_propagation(arr, structure=structure, mask=mask)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
