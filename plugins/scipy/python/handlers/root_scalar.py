import numpy as np
from scipy.optimize import root_scalar


def handle_root_scalar(params, inputs, request_id):
    expression = params.get('expression', 'x**2 - 2')
    method = params.get('method', 'brentq')
    bracket_low = float(params.get('bracket_low', -10.0))
    bracket_high = float(params.get('bracket_high', 10.0))
    x0 = float(params.get('x0', 0.0))

    ns = {'np': np, 'sin': np.sin, 'cos': np.cos, 'exp': np.exp, 'log': np.log, 'sqrt': np.sqrt, 'pi': np.pi, 'abs': np.abs}
    func = eval(f'lambda x: {expression}', {"__builtins__": {}}, ns)

    if method in ['bisect', 'brentq', 'brenth', 'ridder', 'toms748']:
        result = root_scalar(func, bracket=[bracket_low, bracket_high], method=method)
    elif method in ['newton', 'secant']:
        result = root_scalar(func, x0=x0, method=method)
    else:
        result = root_scalar(func, bracket=[bracket_low, bracket_high], method=method)

    return {
        'root_result': {
            'root': float(result.root),
            'converged': bool(result.converged),
            'iterations': int(result.iterations),
            'function_calls': int(result.function_calls),
        }
    }
