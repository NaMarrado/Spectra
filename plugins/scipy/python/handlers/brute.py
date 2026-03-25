import numpy as np
import json
from scipy.optimize import brute


def handle_brute(params, inputs, request_id):
    expression = params.get('expression', 'x**2')
    ranges_json = params.get('ranges_json', '[[0, 10, 1]]')
    Ns = int(params.get('Ns', 20))

    ranges = json.loads(ranges_json)

    ns = {'np': np, 'sin': np.sin, 'cos': np.cos, 'exp': np.exp, 'log': np.log, 'sqrt': np.sqrt, 'pi': np.pi, 'abs': np.abs}
    func = eval(f'lambda x: {expression}', {"__builtins__": {}}, ns)

    xmin, fval, grid, fgrid = brute(func, ranges, Ns=Ns, full_output=True)

    return {
        'brute_result': {
            'x_opt': xmin.tolist() if isinstance(xmin, np.ndarray) else float(xmin),
            'fun_opt': float(fval),
            'grid': grid,
            'values': fgrid.tolist() if hasattr(fgrid, 'tolist') else fgrid,
        }
    }
