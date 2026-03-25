from scipy.special import chdtrc

def handle_special_chdtrc(params, inputs, request_id):
    v = float(params.get('v', 5.0))
    x = float(params.get('x', 2.0))
    result = float(chdtrc(v, x))
    return {'result': {'value': result}}
