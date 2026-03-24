import numpy as np


def handle_polyfit(params, inputs, request_id):
    data = inputs.get('data', {})
    degree = int(params.get('degree', 2))

    if isinstance(data, list) and len(data) > 0 and isinstance(data[0], dict):
        x = np.array([d.get('wavelength', i) for i, d in enumerate(data)])
        y = np.array([d.get('absorption', d.get('value', 0)) for d in data])
    else:
        raw = np.array(data.get('data', []))
        if raw.ndim == 2 and raw.shape[1] >= 2:
            x = raw[:, 0]
            y = raw[:, 1]
        else:
            x = np.arange(len(raw))
            y = raw

    coefficients = np.polyfit(x, y, degree)
    fitted = np.polyval(coefficients, x)
    residuals = y - fitted

    return {
        'result': {
            'coefficients': coefficients.tolist(),
            'fitted_data': fitted.tolist(),
            'residuals': residuals.tolist(),
            'x': x.tolist(),
            'degree': degree,
            'r_squared': float(1 - np.sum(residuals**2) / np.sum((y - np.mean(y))**2)),
        }
    }
