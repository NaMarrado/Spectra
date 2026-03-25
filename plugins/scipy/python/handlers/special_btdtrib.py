from scipy.special import btdtrib

def handle_special_btdtrib(params, inputs, request_id):
    a = float(params.get('a', 1.0))
    p = float(params.get('p', 0.5))
    x = float(params.get('x', 0.5))
    result = float(btdtrib(a, p, x))
    return {'result': {'value': result}}
