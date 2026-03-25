from scipy.special import ellipeinc

def handle_special_ellipeinc(params, inputs, request_id):
    phi = float(params.get('phi', 0.5))
    m = float(params.get('m', 0.5))
    result = float(ellipeinc(phi, m))
    return {'result': {'value': result}}
