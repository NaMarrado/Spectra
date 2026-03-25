import numpy as np
from scipy.optimize import root as scipy_root

def handle_root(params, inputs, request_id):
    method = params.get('method', 'hybr')
    expression = params.get('expression', 'x**2 - 4')
    x0 = params.get('x0', 1.0)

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

    result = scipy_root(func, x0, method=method)

    return {
        'root_result': {
            'root': result.x.tolist(),
            'fun': result.fun.tolist(),
            'success': bool(result.success),
            'message': str(result.message),
        }
    }
