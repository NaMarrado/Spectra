import numpy as np
from scipy.optimize import isotonic_regression


def handle_isotonic_regression(params, inputs, request_id):
    data_input = inputs.get('data', {})
    data = np.array(data_input.get('data', []))
    increasing = params.get('increasing', True)

    y = isotonic_regression(data, increasing=increasing)

    return {
        'isotonic_result': {
            'x': data.tolist(),
            'y': y.tolist(),
        }
    }
