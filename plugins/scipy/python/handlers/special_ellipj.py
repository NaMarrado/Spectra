from scipy.special import ellipj

def handle_special_ellipj(params, inputs, request_id):
    u = float(params.get('u', 0.5))
    m = float(params.get('m', 0.5))
    sn, cn, dn, ph = ellipj(u, m)
    return {'result': {'sn': float(sn), 'cn': float(cn), 'dn': float(dn), 'ph': float(ph)}}
