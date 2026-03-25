from scipy.special import ellipk

def handle_special_ellipk(params, inputs, request_id):
    m = float(params.get('m', 0.5))
    result = float(ellipk(m))
    return {'result': {'value': result}}
