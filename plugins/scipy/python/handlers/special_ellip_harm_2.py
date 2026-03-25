from scipy.special import ellip_harm_2

def handle_special_ellip_harm_2(params, inputs, request_id):
    h2 = float(params.get('h2', 0.5))
    k2 = float(params.get('k2', 0.5))
    n = int(params.get('n', 1))
    p = int(params.get('p', 1))
    s = int(params.get('s', 0))
    result = float(ellip_harm_2(h2, k2, n, p, s))
    return {'result': {'value': result}}
