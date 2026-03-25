import numpy as np
from scipy.ndimage import generate_binary_structure

def handle_ndimage_generate_binary_structure(params, inputs, request_id):
    rank = int(params.get('rank', 2))
    connectivity = int(params.get('connectivity', 1))

    result = generate_binary_structure(rank, connectivity)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
