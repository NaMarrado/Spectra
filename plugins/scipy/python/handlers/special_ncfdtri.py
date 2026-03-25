from scipy.special import ncfdtri

def handle_special_ncfdtri(params, inputs, request_id):
    dfn = float(params.get('dfn', 5.0))
    dfd = float(params.get('dfd', 10.0))
    nc = float(params.get('nc', 1.0))
    p = float(params.get('p', 0.5))
    result = float(ncfdtri(dfn, dfd, nc, p))
    return {'result': {'value': result}}
