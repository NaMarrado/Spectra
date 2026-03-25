from scipy.special import elliprf

def handle_special_elliprf(params, inputs, request_id):
    x = float(params.get('x', 0.5))
    y = float(params.get('y', 1.0))
    z = float(params.get('z', 2.0))
    result = float(elliprf(x, y, z))
    return {'result': {'value': result}}
