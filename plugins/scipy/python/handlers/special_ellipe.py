from scipy.special import ellipe

def handle_special_ellipe(params, inputs, request_id):
    m = float(params.get('m', 0.5))
    result = float(ellipe(m))
    return {'result': {'value': result}}
