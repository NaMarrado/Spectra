import numpy as np
from scipy.optimize import least_squares as scipy_least_squares

MODELS = {
    'linear': lambda x, a, b: a * x + b,
    'quadratic': lambda x, a, b, c: a * x**2 + b * x + c,
    'exponential': lambda x, a, b, c: a * np.exp(b * x) + c,
    'gaussian': lambda x, a, mu, sigma: a * np.exp(-(x - mu)**2 / (2 * sigma**2)),
    'power': lambda x, a, b: a * x**b,
    'logarithmic': lambda x, a, b: a * np.log(x) + b,
}

def handle_least_squares(params, inputs, request_id):
    data = inputs.get('data', {})
    x = np.array(data.get('x', []))
    y = np.array(data.get('y', []))
    model = params.get('model', 'linear')
    func = MODELS[model]

    def residuals_func(p, x, y, func):
        return y - func(x, *p)

    if model == 'linear':
        p0 = [1.0, 0.0]
    elif model == 'quadratic':
        p0 = [1.0, 1.0, 0.0]
    elif model == 'exponential':
        p0 = [1.0, 0.1, 0.0]
    elif model == 'gaussian':
        p0 = [1.0, np.mean(x), 1.0]
    elif model == 'power':
        p0 = [1.0, 1.0]
    elif model == 'logarithmic':
        p0 = [1.0, 0.0]
    else:
        p0 = [1.0] * 3

    result = scipy_least_squares(residuals_func, p0, args=(x, y, func))
    popt = result.x
    y_fit = func(x, *popt)
    residuals = y - y_fit
    ss_res = float(np.sum(residuals**2))
    ss_tot = float(np.sum((y - np.mean(y))**2))
    r_squared = 1 - ss_res / ss_tot if ss_tot != 0 else 0.0

    return {
        'fit_result': {
            'x': x.tolist(),
            'fitted_data': y_fit.tolist(),
            'residuals': residuals.tolist(),
            'parameters': popt.tolist(),
            'r_squared': float(r_squared),
            'model': model,
            'success': bool(result.success),
            'message': str(result.message),
        }
    }
