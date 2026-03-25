import numpy as np
from scipy.integrate import simpson as scipy_simpson

def handle_simpson(params, inputs, request_id):
    data = inputs.get('data', {})
    y = np.array(data.get('data', []))
    dx = float(params.get('dx', 1.0))

    result = scipy_simpson(y, dx=dx)

    return {'result': {'value': float(result)}}
