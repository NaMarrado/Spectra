from scipy.special import gdtrix

def handle_special_gdtrix(params, inputs, request_id):
    a = float(params.get('a', 2.0))
    b = float(params.get('b', 1.0))
    p = float(params.get('p', 0.5))
    result = float(gdtrix(a, b, p))
    return {'result': {'value': result}}
