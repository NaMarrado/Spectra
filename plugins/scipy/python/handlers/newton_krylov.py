import numpy as np
from scipy.optimize import newton_krylov


def handle_newton_krylov(params, inputs, request_id):
    expression = params.get('expression', 'x**2 - 2')
    x0 = float(params.get('x0', 1.0))

    ns = {'np': np, 'sin': np.sin, 'cos': np.cos, 'exp': np.exp, 'log': np.log, 'sqrt': np.sqrt, 'pi': np.pi, 'abs': np.abs}
    func = eval(f'lambda x: {expression}', {"__builtins__": {}}, ns)

    result = newton_krylov(func, x0, maxiter=100)

    return {
        'newton_krylov_result': {
            'root': float(result) if isinstance(result, (int, float, np.number)) else result.tolist(),
            'success': True,
        }
    }
