from scipy.special import zeta

def handle_special_zeta(params, inputs, request_id):
    x = float(params.get('x', 2.0))
    q = float(params.get('q', 1.0))
    result = float(zeta(x, q))
    return {'result': {'value': result}}
