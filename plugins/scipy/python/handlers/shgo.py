import numpy as np
import json
from scipy.optimize import shgo


def handle_shgo(params, inputs, request_id):
    expression = params.get('expression', 'x**2')
    bounds_json = params.get('bounds_json', '[[0, 10]]')

    bounds = json.loads(bounds_json)

    ns = {'np': np, 'sin': np.sin, 'cos': np.cos, 'exp': np.exp, 'log': np.log, 'sqrt': np.sqrt, 'pi': np.pi, 'abs': np.abs}
    func = eval(f'lambda x: {expression}', {"__builtins__": {}}, ns)

    result = shgo(func, bounds)

    xl = result.xl.tolist() if hasattr(result.xl, 'tolist') else result.xl
    funl = result.funl.tolist() if hasattr(result.funl, 'tolist') else result.funl

    return {
        'optimization_result': {
            'x_opt': result.x.tolist(),
            'fun_opt': float(result.fun),
            'success': bool(result.success),
            'xl': xl,
            'funl': funl,
        }
    }
