from scipy.special import expn

def handle_special_expn(params, inputs, request_id):
    n = int(params.get('n', 1))
    x = float(params.get('x', 0.0))
    result = float(expn(n, x))
    return {'result': {'value': result}}
