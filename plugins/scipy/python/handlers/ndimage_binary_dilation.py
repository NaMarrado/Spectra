import numpy as np
from scipy.ndimage import binary_dilation

def handle_ndimage_binary_dilation(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []), dtype=bool)

    iterations = int(params.get('iterations', 1))

    result = binary_dilation(arr, iterations=iterations)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
