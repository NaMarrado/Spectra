from scipy.special import ncfdtridfd

def handle_special_ncfdtridfd(params, inputs, request_id):
    dfn = float(params.get('dfn', 5.0))
    p = float(params.get('p', 0.5))
    nc = float(params.get('nc', 1.0))
    f = float(params.get('f', 2.0))
    result = float(ncfdtridfd(dfn, p, nc, f))
    return {'result': {'value': result}}
