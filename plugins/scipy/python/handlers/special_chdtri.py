from scipy.special import chdtri

def handle_special_chdtri(params, inputs, request_id):
    v = float(params.get('v', 5.0))
    p = float(params.get('p', 0.5))
    result = float(chdtri(v, p))
    return {'result': {'value': result}}
