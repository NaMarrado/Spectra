from scipy.special import ellip_normal

def handle_special_ellip_normal(params, inputs, request_id):
    m1 = int(params.get('m1', 1))
    m2 = int(params.get('m2', 1))
    m3 = int(params.get('m3', 1))
    q = float(params.get('q', 0.5))
    result = ellip_normal(m1, m2, m3, q)
    return {'result': {'value': float(result)}}
