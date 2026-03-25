from scipy.special import ncfdtr

def handle_special_ncfdtr(params, inputs, request_id):
    dfn = float(params.get('dfn', 5.0))
    dfd = float(params.get('dfd', 10.0))
    nc = float(params.get('nc', 1.0))
    f = float(params.get('f', 2.0))
    result = float(ncfdtr(dfn, dfd, nc, f))
    return {'result': {'value': result}}
