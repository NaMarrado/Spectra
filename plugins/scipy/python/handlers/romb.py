import numpy as np
from scipy.integrate import romb as scipy_romb

def handle_romb(params, inputs, request_id):
    data = inputs.get('data', {})
    y = np.array(data.get('data', []))
    dx = float(params.get('dx', 1.0))

    result = scipy_romb(y, dx=dx)

    return {'result': {'value': float(result)}}
