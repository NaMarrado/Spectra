import numpy as np
import json
from scipy.integrate import cubature as scipy_cubature

def handle_cubature(params, inputs, request_id):
    expression = params.get('expression', 'x*y')
    ndim = int(params.get('ndim', 2))
    a_json = params.get('a_json', '[0, 0]')
    b_json = params.get('b_json', '[1, 1]')

    a = np.array(json.loads(a_json))
    b = np.array(json.loads(b_json))

    ns = {'np': np, 'sin': np.sin, 'cos': np.cos, 'exp': np.exp, 'log': np.log, 'sqrt': np.sqrt, 'pi': np.pi, 'abs': np.abs}
    func = eval(f'lambda *args: {expression}', {"__builtins__": {}}, ns)

    result, error = scipy_cubature(func, ndim, a, b)

    return {'result': {'value': float(result), 'error': float(error)}}
