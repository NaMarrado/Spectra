import numpy as np
from scipy.integrate import nsum as scipy_nsum

def handle_nsum(params, inputs, request_id):
    expression = params.get('expression', '1/k**2')
    a = int(params.get('a', 0))
    b = int(params.get('b', 100))

    ns = {'np': np, 'sin': np.sin, 'cos': np.cos, 'exp': np.exp, 'log': np.log, 'sqrt': np.sqrt, 'pi': np.pi, 'abs': np.abs}
    func = eval(f'lambda k: {expression}', {"__builtins__": {}}, ns)

    result, error = scipy_nsum(func, a, b)

    return {'result': {'value': float(result), 'error': float(error)}}
