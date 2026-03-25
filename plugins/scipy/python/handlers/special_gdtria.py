from scipy.special import gdtria

def handle_special_gdtria(params, inputs, request_id):
    p = float(params.get('p', 0.5))
    b = float(params.get('b', 1.0))
    x = float(params.get('x', 2.0))
    result = float(gdtria(p, b, x))
    return {'result': {'value': result}}
