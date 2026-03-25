from scipy.special import ellipkm1

def handle_special_ellipkm1(params, inputs, request_id):
    p = float(params.get('p', 0.5))
    result = float(ellipkm1(p))
    return {'result': {'value': result}}
