from scipy.special import logsumexp
import numpy as np

def handle_special_logsumexp(params, inputs, request_id):
    x = params.get('x', [1.0, 2.0])
    x_arr = np.array(x)
    result = float(logsumexp(x_arr))
    return {'result': {'value': result}}
