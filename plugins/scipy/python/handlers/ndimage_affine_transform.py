import numpy as np
from scipy.ndimage import affine_transform

def handle_ndimage_affine_transform(params, inputs, request_id):
    data = inputs.get('data', {})
    arr = np.array(data.get('data', []))

    matrix_input = inputs.get('matrix', {})
    matrix = np.array(matrix_input.get('data', []))

    order = int(params.get('order', 3))
    mode = params.get('mode', 'constant')

    result = affine_transform(arr, matrix, order=order, mode=mode)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
