from scipy.special import elliprg

def handle_special_elliprg(params, inputs, request_id):
    x = float(params.get('x', 0.5))
    y = float(params.get('y', 1.0))
    z = float(params.get('z', 2.0))
    result = float(elliprg(x, y, z))
    return {'result': {'value': result}}
