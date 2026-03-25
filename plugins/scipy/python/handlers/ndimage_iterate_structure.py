import numpy as np
from scipy.ndimage import iterate_structure

def handle_ndimage_iterate_structure(params, inputs, request_id):
    structure_input = inputs.get('structure', {})
    structure = np.array(structure_input.get('data', []), dtype=bool)

    rank = int(params.get('rank', 2))
    connectivity = int(params.get('connectivity', 1))
    iterations = int(params.get('iterations', 2))

    result = iterate_structure(structure, iterations)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
