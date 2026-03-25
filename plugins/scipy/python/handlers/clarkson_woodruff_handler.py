import numpy as np
from scipy.linalg import clarkson_woodruff_transform

def handle_clarkson_woodruff_transform(params, inputs, request_id):
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    sketch_size = params.get('sketch_size', 10)
    seed = params.get('seed', None)

    result = clarkson_woodruff_transform(M, sketch_size=sketch_size, random_state=seed)

    return {
        'result': {
            'data': result.tolist(),
            'shape': list(result.shape)
        }
    }
