import numpy as np
from scipy.stats import sobol_indices


def handle_sobol_indices(params, inputs, request_id):
    func_expression = params.get('func_expression', 'x**2 + 2*y')
    n_vars = int(params.get('n_vars', 2))
    n_samples = int(params.get('n_samples', 1024))

    safe_namespace = {
        'np': np,
        'x': None,
        'y': None,
        'z': None,
        'w': None,
    }

    def func(*args):
        namespace = safe_namespace.copy()
        var_names = ['x', 'y', 'z', 'w']
        for i, arg in enumerate(args[:n_vars]):
            namespace[var_names[i]] = arg
        return eval(func_expression, {'__builtins__': {}}, namespace)

    res = sobol_indices(
        func=func,
        n_vars=n_vars,
        n_samples=n_samples
    )

    return {
        'result': {
            'first_order': res.first_order.tolist() if hasattr(res.first_order, 'tolist') else res.first_order,
            'total_order': res.total_order.tolist() if hasattr(res.total_order, 'tolist') else res.total_order,
        }
    }
