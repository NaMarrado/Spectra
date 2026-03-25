from scipy.special import gdtrc

def handle_special_gdtrc(params, inputs, request_id):
    a = float(params.get('a', 2.0))
    b = float(params.get('b', 1.0))
    x = float(params.get('x', 2.0))
    result = float(gdtrc(a, b, x))
    return {'result': {'value': result}}
