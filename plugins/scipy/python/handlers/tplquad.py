import numpy as np
from scipy.integrate import tplquad as scipy_tplquad

def handle_tplquad(params, inputs, request_id):
    expression = params.get('expression', 'z*y*x')
    x_low = float(params.get('x_low', 0))
    x_high = float(params.get('x_high', 1))
    y_low = float(params.get('y_low', 0))
    y_high = float(params.get('y_high', 1))
    z_low = float(params.get('z_low', 0))
    z_high = float(params.get('z_high', 1))

    ns = {'np': np, 'sin': np.sin, 'cos': np.cos, 'exp': np.exp, 'log': np.log, 'sqrt': np.sqrt, 'pi': np.pi, 'abs': np.abs}
    func = eval(f'lambda z, y, x: {expression}', {"__builtins__": {}}, ns)

    result, error = scipy_tplquad(func, x_low, x_high, lambda x: y_low, lambda x: y_high, lambda x, y: z_low, lambda x, y: z_high)

    return {'result': {'value': float(result), 'error': float(error)}}
