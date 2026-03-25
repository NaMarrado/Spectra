import numpy as np
from scipy.ndimage import morphological_laplace

def handle_ndimage_morphological_laplace(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))

    size = int(params.get('size', 3))

    result = morphological_laplace(arr, size=size)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
