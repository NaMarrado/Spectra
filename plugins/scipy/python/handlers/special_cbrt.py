from scipy.special import cbrt

def handle_special_cbrt(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    result = float(cbrt(x))
    return {'result': {'value': result}}
