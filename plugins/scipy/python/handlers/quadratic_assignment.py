import numpy as np
from scipy.optimize import quadratic_assignment


def handle_quadratic_assignment(params, inputs, request_id):
    A_data = inputs.get('A', {})
    A = np.array(A_data.get('data', []))

    B_data = inputs.get('B', {})
    B = np.array(B_data.get('data', []))

    method = params.get('method', 'faq')

    result = quadratic_assignment(A, B, method=method)

    return {
        'quadratic_assignment_result': {
            'permutation': result.col_ind.tolist(),
            'fun_opt': float(result.fun),
            'nit': int(result.nit),
        }
    }
