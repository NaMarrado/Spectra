from scipy.special import btdtria

def handle_special_btdtria(params, inputs, request_id):
    p = float(params.get('p', 0.5))
    b = float(params.get('b', 1.0))
    x = float(params.get('x', 0.5))
    result = float(btdtria(p, b, x))
    return {'result': {'value': result}}
