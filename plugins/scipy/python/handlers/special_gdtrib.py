from scipy.special import gdtrib

def handle_special_gdtrib(params, inputs, request_id):
    a = float(params.get('a', 2.0))
    p = float(params.get('p', 0.5))
    x = float(params.get('x', 2.0))
    result = float(gdtrib(a, p, x))
    return {'result': {'value': result}}
