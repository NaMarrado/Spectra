from scipy.special import softmax
import numpy as np

def handle_special_softmax_special(params, inputs, request_id):
    x = params.get('x', [1.0, 2.0])
    x_arr = np.array(x)
    result = softmax(x_arr)
    return {'result': {'value': result.tolist()}}
