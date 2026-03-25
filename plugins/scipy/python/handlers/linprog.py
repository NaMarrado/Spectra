import numpy as np
from scipy.optimize import linprog as scipy_linprog

def handle_linprog(params, inputs, request_id):
    method = params.get('method', 'highs')

    c_data = inputs.get('c_data', {})
    c = np.array(c_data.get('data', []))

    A_ub_data = inputs.get('A_ub_data', {})
    A_ub = np.array(A_ub_data.get('data', []))

    b_ub_data = inputs.get('b_ub_data', {})
    b_ub = np.array(b_ub_data.get('data', []))

    result = scipy_linprog(c, A_ub=A_ub, b_ub=b_ub, method=method)

    return {
        'optimization_result': {
            'x_opt': result.x.tolist(),
            'fun_opt': float(result.fun),
            'success': bool(result.success),
            'message': str(result.message),
        }
    }
