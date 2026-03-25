import numpy as np
import json
from scipy.optimize import milp, LinearConstraint, Bounds


def handle_milp(params, inputs, request_id):
    c_data = inputs.get('c', {})
    c = np.array(c_data.get('data', []))

    integrality_json = params.get('integrality_json', '[0, 0]')
    bounds_json = params.get('bounds_json', '[[-1e10, 1e10]]')

    integrality = np.array(json.loads(integrality_json))
    bounds_list = json.loads(bounds_json)

    lb = np.array([b[0] for b in bounds_list])
    ub = np.array([b[1] for b in bounds_list])
    bounds = Bounds(lb, ub)

    constraints = LinearConstraint(np.eye(len(c)), np.full(len(c), -1e10), np.full(len(c), 1e10))

    result = milp(c=c, integrality=integrality, bounds=bounds, constraints=constraints)

    return {
        'optimization_result': {
            'x_opt': result.x.tolist(),
            'fun_opt': float(result.fun),
            'success': bool(result.success),
            'message': result.message,
        }
    }
