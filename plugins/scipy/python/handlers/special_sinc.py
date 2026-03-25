from scipy.special import sinc

def handle_special_sinc(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    result = float(sinc(x))
    return {'result': {'value': result}}
