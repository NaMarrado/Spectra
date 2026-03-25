from scipy.special import gdtr

def handle_special_gdtr(params, inputs, request_id):
    a = float(params.get('a', 2.0))
    b = float(params.get('b', 1.0))
    x = float(params.get('x', 2.0))
    result = float(gdtr(a, b, x))
    return {'result': {'value': result}}
