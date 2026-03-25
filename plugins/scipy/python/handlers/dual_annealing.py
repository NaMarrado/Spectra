import numpy as np
import json
from scipy.optimize import dual_annealing


def handle_dual_annealing(params, inputs, request_id):
    expression = params.get('expression', 'x**2')
    bounds_json = params.get('bounds_json', '[[0, 10]]')
    maxiter = int(params.get('maxiter', 1000))
    seed = params.get('seed', None)

    if seed is not None:
        seed = int(seed)

    bounds = json.loads(bounds_json)

    ns = {'np': np, 'sin': np.sin, 'cos': np.cos, 'exp': np.exp, 'log': np.log, 'sqrt': np.sqrt, 'pi': np.pi, 'abs': np.abs}
    func = eval(f'lambda x: {expression}', {"__builtins__": {}}, ns)

    result = dual_annealing(func, bounds, maxiter=maxiter, seed=seed)

    return {
        'optimization_result': {
            'x_opt': result.x.tolist(),
            'fun_opt': float(result.fun),
            'success': bool(result.success),
            'message': result.message,
            'nit': int(result.nit),
            'nfev': int(result.nfev),
        }
    }
