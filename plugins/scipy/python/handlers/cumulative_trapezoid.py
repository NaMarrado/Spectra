import numpy as np
from scipy.integrate import cumulative_trapezoid as scipy_cumulative_trapezoid

def handle_cumulative_trapezoid(params, inputs, request_id):
    data = inputs.get('data', {})
    y = np.array(data.get('data', []))
    dx = float(params.get('dx', 1.0))

    result = scipy_cumulative_trapezoid(y, dx=dx)

    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
