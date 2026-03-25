from scipy.special import lpmv


def handle_special_lpmv(params, inputs, request_id):
    m = float(params['m'])
    v = float(params['v'])
    x = float(params['x'])
    value = float(lpmv(m, v, x))
    return {'result': {'value': value}}
