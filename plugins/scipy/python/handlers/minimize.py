import numpy as np
from scipy.optimize import minimize as scipy_minimize

def handle_minimize(params, inputs, request_id):
    method = params.get('method', 'BFGS')
    expression = params.get('expression', 'x**2')
    x0 = params.get('x0', 0.0)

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

    result = scipy_minimize(func, x0, method=method)

    return {
        'optimization_result': {
            'x_opt': result.x.tolist(),
            'fun_opt': float(result.fun),
            'success': bool(result.success),
            'message': str(result.message),
            'nit': int(result.nit),
        }
    }
