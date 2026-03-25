from scipy.special import expit

def handle_special_expit(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    result = float(expit(x))
    return {'result': {'value': result}}
