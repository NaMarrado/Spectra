import numpy as np
from scipy.integrate import odeint as scipy_odeint

def handle_odeint(params, inputs, request_id):
    expression = params.get('expression', '-0.5*y')
    y0 = float(params.get('y0', 1))
    t_start = float(params.get('t_start', 0))
    t_end = float(params.get('t_end', 10))
    num_points = int(params.get('num_points', 200))
    ns = {'np': np, 'sin': np.sin, 'cos': np.cos, 'exp': np.exp, 'log': np.log, 'sqrt': np.sqrt, 'pi': np.pi, 'abs': np.abs}
    func = eval(f'lambda y, t: {expression}', {"__builtins__": {}}, ns)
    t = np.linspace(t_start, t_end, num_points)
    solution = scipy_odeint(func, y0, t)
    return {'result': {'t': t.tolist(), 'y': solution.flatten().tolist(), 'shape': list(solution.shape)}}
