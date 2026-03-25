import numpy as np
from scipy.optimize import curve_fit as scipy_curve_fit

MODELS = {
    'linear': lambda x, a, b: a * x + b,
    'quadratic': lambda x, a, b, c: a * x**2 + b * x + c,
    'exponential': lambda x, a, b, c: a * np.exp(b * x) + c,
    'gaussian': lambda x, a, mu, sigma: a * np.exp(-(x - mu)**2 / (2 * sigma**2)),
    'power': lambda x, a, b: a * x**b,
    'logarithmic': lambda x, a, b: a * np.log(x) + b,
}

def handle_curve_fit(params, inputs, request_id):
    data = inputs.get('data', {})
    x = np.array(data.get('x', []))
    y = np.array(data.get('y', []))
    model = params.get('model', 'linear')
    func = MODELS[model]
    popt, pcov = scipy_curve_fit(func, x, y)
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
            'covariance': pcov.tolist(),
            'r_squared': float(r_squared),
            'model': model,
        }
    }
