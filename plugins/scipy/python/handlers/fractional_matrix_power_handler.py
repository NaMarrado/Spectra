import numpy as np
from scipy.linalg import fractional_matrix_power

def handle_fractional_matrix_power(params, inputs, request_id):
    data = inputs.get('matrix', {})
    M = np.array(data.get('data', []))
    p = params.get('p', 0.5)

    result = fractional_matrix_power(M, p)

    return {
        'result': {
            'data_real': np.real(result).tolist(),
            'data_imag': np.imag(result).tolist(),
            'shape': list(result.shape)
        }
    }
