import numpy as np
from scipy.spatial.distance import squareform


def handle_spatial_squareform(params, inputs, request_id):
    data_input = inputs.get('data', {})
    data = np.array(data_input.get('value', []))

    result = squareform(data)

    return {
        'result': {
            'value': result.tolist(),
            'shape': list(result.shape),
        }
    }
