from scipy.special import diric

def handle_special_diric(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    n = int(params.get('n', 1))
    result = float(diric(x, n))
    return {'result': {'value': result}}
