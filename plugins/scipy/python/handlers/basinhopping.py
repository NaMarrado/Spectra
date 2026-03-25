import numpy as np
from scipy.optimize import basinhopping


def handle_basinhopping(params, inputs, request_id):
    expression = params.get('expression', 'x**2')
    x0 = float(params.get('x0', 0.0))
    niter = int(params.get('niter', 100))
    T = float(params.get('T', 1.0))
    stepsize = float(params.get('stepsize', 0.5))
    seed = params.get('seed', None)

    if seed is not None:
        seed = int(seed)
        np.random.seed(seed)

    ns = {'np': np, 'sin': np.sin, 'cos': np.cos, 'exp': np.exp, 'log': np.log, 'sqrt': np.sqrt, 'pi': np.pi, 'abs': np.abs}
    func = eval(f'lambda x: {expression}', {"__builtins__": {}}, ns)

    minimizer_kwargs = {'method': 'L-BFGS-B'}
    take_step = StepTaker(stepsize)

    result = basinhopping(func, x0, niter=niter, T=T, minimizer_kwargs=minimizer_kwargs, take_step=take_step, seed=seed)

    return {
        'optimization_result': {
            'x_opt': result.x.tolist() if isinstance(result.x, np.ndarray) else float(result.x),
            'fun_opt': float(result.fun),
            'success': bool(result.lowest_optimization_result.success),
            'message': result.lowest_optimization_result.message,
            'nit': int(result.nit),
        }
    }


class StepTaker:
    def __init__(self, stepsize):
        self.stepsize = stepsize

    def __call__(self, x):
        s = np.random.normal(0, self.stepsize, size=np.atleast_1d(x).shape)
        return x + s
