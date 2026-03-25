import numpy as np
from scipy.integrate import tanhsinh as scipy_tanhsinh

def handle_tanhsinh(params, inputs, request_id):
    expression = params.get('expression', 'x**2')
    a = float(params.get('a', 0))
    b = float(params.get('b', 1))

    ns = {'np': np, 'sin': np.sin, 'cos': np.cos, 'exp': np.exp, 'log': np.log, 'sqrt': np.sqrt, 'pi': np.pi, 'abs': np.abs}
    func = eval(f'lambda x: {expression}', {"__builtins__": {}}, ns)

    ig = scipy_tanhsinh(func, a, b)
    result, error = ig(1e-8)

    return {'result': {'value': float(result), 'error': float(error), 'nfev': int(ig.num_fev)}}
