from scipy.special import log1p

def handle_special_log1p_special(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    result = float(log1p(x))
    return {'result': {'value': result}}
