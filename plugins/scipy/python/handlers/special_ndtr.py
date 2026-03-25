from scipy.special import ndtr

def handle_special_ndtr(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    result = float(ndtr(x))
    return {'result': {'value': result}}
