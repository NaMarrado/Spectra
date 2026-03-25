import numpy as np
import json
from scipy.integrate import solve_ivp as scipy_solve_ivp

def handle_solve_ivp(params, inputs, request_id):
    expression = params.get('expression', 'y[0] - y[1]')
    y0_json = params.get('y0_json', '[1]')
    t_start = float(params.get('t_start', 0))
    t_end = float(params.get('t_end', 10))
    num_points = int(params.get('num_points', 200))
    method = params.get('method', 'RK45')

    y0 = json.loads(y0_json)
    t_span = (t_start, t_end)
    t_eval = np.linspace(t_start, t_end, num_points)

    ns = {'np': np, 'sin': np.sin, 'cos': np.cos, 'exp': np.exp, 'log': np.log, 'sqrt': np.sqrt, 'pi': np.pi, 'abs': np.abs}
    func = eval(f'lambda t, y: {expression}', {"__builtins__": {}}, ns)

    sol = scipy_solve_ivp(func, t_span, y0, method=method, t_eval=t_eval)

    y_data = sol.y.tolist() if sol.y.ndim > 1 else [sol.y.tolist()]

    return {
        'result': {
            't': sol.t.tolist(),
            'y': y_data,
            'shape': list(sol.y.shape),
            'success': bool(sol.status == 0),
            'message': sol.message
        }
    }
