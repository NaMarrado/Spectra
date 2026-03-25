from scipy.special import elliprj

def handle_special_elliprj(params, inputs, request_id):
    x = float(params.get('x', 0.5))
    y = float(params.get('y', 1.0))
    z = float(params.get('z', 2.0))
    p = float(params.get('p', 1.5))
    result = float(elliprj(x, y, z, p))
    return {'result': {'value': result}}
