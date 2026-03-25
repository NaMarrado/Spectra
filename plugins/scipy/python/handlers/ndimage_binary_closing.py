import numpy as np
from scipy.ndimage import binary_closing

def handle_ndimage_binary_closing(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []), dtype=bool)

    iterations = int(params.get('iterations', 1))

    result = binary_closing(arr, iterations=iterations)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
