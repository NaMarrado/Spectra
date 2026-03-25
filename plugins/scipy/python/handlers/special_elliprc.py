from scipy.special import elliprc

def handle_special_elliprc(params, inputs, request_id):
    x = float(params.get('x', 0.5))
    y = float(params.get('y', 1.0))
    result = float(elliprc(x, y))
    return {'result': {'value': result}}
