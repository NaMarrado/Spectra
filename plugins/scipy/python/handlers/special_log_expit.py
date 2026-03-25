from scipy.special import log_expit

def handle_special_log_expit(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    result = float(log_expit(x))
    return {'result': {'value': result}}
