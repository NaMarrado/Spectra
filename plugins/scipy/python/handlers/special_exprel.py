from scipy.special import exprel

def handle_special_exprel(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    result = float(exprel(x))
    return {'result': {'value': result}}
