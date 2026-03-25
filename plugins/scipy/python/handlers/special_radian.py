from scipy.special import radian

def handle_special_radian(params, inputs, request_id):
    d = float(params.get('d', 0.0))
    m = float(params.get('m', 0.0))
    s = float(params.get('s', 0.0))
    result = float(radian(d, m, s))
    return {'result': {'value': result}}
