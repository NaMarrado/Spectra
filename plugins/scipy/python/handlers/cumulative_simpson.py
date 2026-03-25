import numpy as np
from scipy.integrate import cumulative_simpson as scipy_cumulative_simpson

def handle_cumulative_simpson(params, inputs, request_id):
    data = inputs.get('data', {})
    y = np.array(data.get('data', []))
    dx = float(params.get('dx', 1.0))

    result = scipy_cumulative_simpson(y, dx=dx)

    return {'result': {'data': result.tolist(), 'shape': list(result.shape)}}
