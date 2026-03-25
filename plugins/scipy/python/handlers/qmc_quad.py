import numpy as np
import json
from scipy.integrate import qmc_quad as scipy_qmc_quad

def handle_qmc_quad(params, inputs, request_id):
    expression = params.get('expression', 'x*y')
    a_json = params.get('a_json', '[0, 0]')
    b_json = params.get('b_json', '[1, 1]')
    n_points = int(params.get('n_points', 1024))

    a = np.array(json.loads(a_json))
    b = np.array(json.loads(b_json))

    ns = {'np': np, 'sin': np.sin, 'cos': np.cos, 'exp': np.exp, 'log': np.log, 'sqrt': np.sqrt, 'pi': np.pi, 'abs': np.abs}
    func = eval(f'lambda *args: {expression}', {"__builtins__": {}}, ns)

    result, error = scipy_qmc_quad(func, a, b, n=n_points)

    return {'result': {'value': float(result), 'error': float(error)}}
