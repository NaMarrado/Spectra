import numpy as np
from scipy.integrate import dblquad as scipy_dblquad

def handle_dblquad(params, inputs, request_id):
    expression = params.get('expression', 'x*y')
    x_lower = float(params.get('x_lower', 0))
    x_upper = float(params.get('x_upper', 1))
    y_lower = float(params.get('y_lower', 0))
    y_upper = float(params.get('y_upper', 1))
    ns = {'np': np, 'sin': np.sin, 'cos': np.cos, 'exp': np.exp, 'log': np.log, 'sqrt': np.sqrt, 'pi': np.pi, 'abs': np.abs}
    func = eval(f'lambda y, x: {expression}', {"__builtins__": {}}, ns)
    result, error = scipy_dblquad(func, x_lower, x_upper, lambda x: y_lower, lambda x: y_upper)
    return {'result': {'value': float(result), 'error': float(error)}}
