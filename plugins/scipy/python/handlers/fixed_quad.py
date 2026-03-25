import numpy as np
from scipy.integrate import fixed_quad as scipy_fixed_quad

def handle_fixed_quad(params, inputs, request_id):
    expression = params.get('expression', 'x**2')
    a = float(params.get('a', 0))
    b = float(params.get('b', 1))
    n = int(params.get('n', 5))

    ns = {'np': np, 'sin': np.sin, 'cos': np.cos, 'exp': np.exp, 'log': np.log, 'sqrt': np.sqrt, 'pi': np.pi, 'abs': np.abs}
    func = eval(f'lambda x: {expression}', {"__builtins__": {}}, ns)

    result, none_val = scipy_fixed_quad(func, a, b, n=n)

    return {'result': {'value': float(result), 'none_placeholder': None}}
