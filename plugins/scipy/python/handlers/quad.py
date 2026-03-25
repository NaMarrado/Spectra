import numpy as np
from scipy.integrate import quad as scipy_quad

def handle_quad(params, inputs, request_id):
    expression = params.get('expression', 'x**2')
    a = float(params.get('lower', 0))
    b = float(params.get('upper', 1))
    ns = {'np': np, 'sin': np.sin, 'cos': np.cos, 'exp': np.exp, 'log': np.log, 'sqrt': np.sqrt, 'pi': np.pi, 'abs': np.abs}
    func = eval(f'lambda x: {expression}', {"__builtins__": {}}, ns)
    result, error = scipy_quad(func, a, b)
    return {'result': {'value': float(result), 'error': float(error)}}
