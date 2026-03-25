import numpy as np
from scipy.integrate import solve_bvp as scipy_solve_bvp

def handle_solve_bvp(params, inputs, request_id):
    rhs_expression = params.get('rhs_expression', 'y[1]')
    bc_expression = params.get('bc_expression', 'y[0] - 0')
    x_start = float(params.get('x_start', 0))
    x_end = float(params.get('x_end', 1))
    num_points = int(params.get('num_points', 50))

    x = np.linspace(x_start, x_end, num_points)
    y = np.zeros((2, x.size))

    ns = {'np': np, 'sin': np.sin, 'cos': np.cos, 'exp': np.exp, 'log': np.log, 'sqrt': np.sqrt, 'pi': np.pi, 'abs': np.abs}

    def fun(x, y):
        return eval(f'[{rhs_expression}]', {"__builtins__": {}}, {**ns, 'y': y})

    def bc(ya, yb):
        return np.array([eval(bc_expression, {"__builtins__": {}}, {**ns, 'y': ya}), 0.0])

    sol = scipy_solve_bvp(fun, bc, x, y)

    return {
        'result': {
            'x': sol.x.tolist(),
            'y': sol.y.tolist() if sol.y.ndim > 1 else [sol.y.tolist()],
            'success': bool(sol.status == 0),
            'message': sol.message
        }
    }
