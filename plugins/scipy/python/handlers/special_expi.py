from scipy.special import expi

def handle_special_expi(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    result = float(expi(x))
    return {'result': {'value': result}}
