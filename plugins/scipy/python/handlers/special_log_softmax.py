from scipy.special import log_softmax
import numpy as np

def handle_special_log_softmax(params, inputs, request_id):
    x = params.get('x', [1.0, 2.0])
    x_arr = np.array(x)
    result = log_softmax(x_arr)
    return {'result': {'value': result.tolist()}}
