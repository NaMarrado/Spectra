import numpy as np


def handle_determinant(params, inputs, request_id):
    matrix_data = inputs.get('matrix', {})

    M = np.array(matrix_data.get('data', []))
    det = np.linalg.det(M)

    return {
        'value': {
            'real': float(np.real(det)),
            'imag': float(np.imag(det)),
            'magnitude': float(abs(det)),
        }
    }
