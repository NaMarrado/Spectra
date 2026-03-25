import numpy as np
from scipy.optimize import minimize_scalar as scipy_minimize_scalar

def handle_minimize_scalar(params, inputs, request_id):
    method = params.get('method', 'brent')
    expression = params.get('expression', 'x**2')
    bounds_low = params.get('bounds_low', -10.0)
    bounds_high = params.get('bounds_high', 10.0)

    ns = {
        'np': np,
        'sin': np.sin,
        'cos': np.cos,
        'exp': np.exp,
        'log': np.log,
        'sqrt': np.sqrt,
        'pi': np.pi,
        'abs': np.abs,
    }
    func = eval(f'lambda x: {expression}', {"__builtins__": {}}, ns)

    if method == 'bounded':
        result = scipy_minimize_scalar(func, bounds=(bounds_low, bounds_high), method=method)
    else:
        result = scipy_minimize_scalar(func, method=method)

    return {
        'optimization_result': {
            'x_opt': float(result.x),
            'fun_opt': float(result.fun),
            'success': bool(result.success),
        }
    }
