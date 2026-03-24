import numpy as np


def handle_matrix_solve(params, inputs, request_id):
    a_data = inputs.get('matrix_a', {})
    b_data = inputs.get('vector_b', {})

    A = np.array(a_data.get('data', []))
    b = np.array(b_data.get('data', []))

    x = np.linalg.solve(A, b)

    return {
        'solution': {
            'data': x.tolist(),
            'shape': list(x.shape),
        }
    }
