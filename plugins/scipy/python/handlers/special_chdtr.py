from scipy.special import chdtr

def handle_special_chdtr(params, inputs, request_id):
    v = float(params.get('v', 5.0))
    x = float(params.get('x', 2.0))
    result = float(chdtr(v, x))
    return {'result': {'value': result}}
