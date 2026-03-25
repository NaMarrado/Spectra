from scipy.special import ellipkinc

def handle_special_ellipkinc(params, inputs, request_id):
    phi = float(params.get('phi', 0.5))
    m = float(params.get('m', 0.5))
    result = float(ellipkinc(phi, m))
    return {'result': {'value': result}}
