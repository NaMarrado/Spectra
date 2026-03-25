from scipy.special import powm1

def handle_special_powm1(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    y = float(params.get('y', 1.0))
    result = float(powm1(x, y))
    return {'result': {'value': result}}
