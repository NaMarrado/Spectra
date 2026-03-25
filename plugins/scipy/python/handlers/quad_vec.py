import numpy as np
from scipy.integrate import quad_vec as scipy_quad_vec

def handle_quad_vec(params, inputs, request_id):
    expression = params.get('expression', 'np.array([x, x**2])')
    a = float(params.get('a', 0))
    b = float(params.get('b', 1))

    ns = {'np': np, 'sin': np.sin, 'cos': np.cos, 'exp': np.exp, 'log': np.log, 'sqrt': np.sqrt, 'pi': np.pi, 'abs': np.abs}
    func = eval(f'lambda x: {expression}', {"__builtins__": {}}, ns)

    result, error = scipy_quad_vec(func, a, b)

    return {'result': {'value': result.tolist() if isinstance(result, np.ndarray) else float(result), 'error': float(error) if isinstance(error, np.ndarray) else float(error)}}
