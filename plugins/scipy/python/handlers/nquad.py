import numpy as np
import json
from scipy.integrate import nquad as scipy_nquad

def handle_nquad(params, inputs, request_id):
    expression = params.get('expression', 'x*y')
    ranges_json = params.get('ranges_json', '[[0,1],[0,1]]')

    ranges = json.loads(ranges_json)

    ns = {'np': np, 'sin': np.sin, 'cos': np.cos, 'exp': np.exp, 'log': np.log, 'sqrt': np.sqrt, 'pi': np.pi, 'abs': np.abs}
    func = eval(f'lambda *args: {expression}', {"__builtins__": {}}, ns)

    result, error = scipy_nquad(func, ranges)

    return {'result': {'value': float(result), 'error': float(error)}}
