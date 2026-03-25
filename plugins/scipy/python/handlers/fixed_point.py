import numpy as np
from scipy.optimize import fixed_point


def handle_fixed_point(params, inputs, request_id):
    expression = params.get('expression', 'x**2')
    x0 = float(params.get('x0', 0.5))
    maxiter = int(params.get('maxiter', 500))

    ns = {'np': np, 'sin': np.sin, 'cos': np.cos, 'exp': np.exp, 'log': np.log, 'sqrt': np.sqrt, 'pi': np.pi, 'abs': np.abs}
    func = eval(f'lambda x: {expression}', {"__builtins__": {}}, ns)

    result = fixed_point(func, x0, maxiter=maxiter, xtol=1e-12)

    converged = True
    try:
        _ = float(result)
    except:
        converged = False

    return {
        'fixed_point_result': {
            'fixed_point': float(result) if isinstance(result, (int, float, np.number)) else result.tolist(),
            'converged': bool(converged),
        }
    }
