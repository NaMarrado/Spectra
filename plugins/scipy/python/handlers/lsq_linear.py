import numpy as np
from scipy.optimize import lsq_linear


def handle_lsq_linear(params, inputs, request_id):
    matrix_a_data = inputs.get('matrix_a', {})
    matrix_a = np.array(matrix_a_data.get('data', []))

    vector_b_data = inputs.get('vector_b', {})
    vector_b = np.array(vector_b_data.get('data', []))

    bounds_low = float(params.get('bounds_low', -1e10))
    bounds_high = float(params.get('bounds_high', 1e10))
    method = params.get('method', 'trf')

    result = lsq_linear(matrix_a, vector_b, bounds=(bounds_low, bounds_high), method=method)

    return {
        'lsq_result': {
            'x': result.x.tolist(),
            'fun': result.fun.tolist() if hasattr(result.fun, 'tolist') else float(result.fun),
            'cost': float(result.cost),
            'optimality': float(result.optimality),
            'nit': int(result.nit),
            'status': int(result.status),
        }
    }
