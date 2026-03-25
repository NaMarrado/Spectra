from scipy.special import log_ndtr

def handle_special_log_ndtr(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    result = float(log_ndtr(x))
    return {'result': {'value': result}}
