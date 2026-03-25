import numpy as np
import json
from scipy.optimize import direct


def handle_direct(params, inputs, request_id):
    expression = params.get('expression', 'x**2')
    bounds_json = params.get('bounds_json', '[[0, 10]]')
    maxiter = int(params.get('maxiter', 1000))

    bounds = json.loads(bounds_json)

    ns = {'np': np, 'sin': np.sin, 'cos': np.cos, 'exp': np.exp, 'log': np.log, 'sqrt': np.sqrt, 'pi': np.pi, 'abs': np.abs}
    func = eval(f'lambda x: {expression}', {"__builtins__": {}}, ns)

    result = direct(func, bounds, maxiter=maxiter)

    return {
        'optimization_result': {
            'x_opt': result.x.tolist(),
            'fun_opt': float(result.fun),
            'success': bool(result.success),
            'message': result.message,
        }
    }
