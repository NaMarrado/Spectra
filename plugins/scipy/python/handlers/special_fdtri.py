from scipy.special import fdtri

def handle_special_fdtri(params, inputs, request_id):
    dfn = float(params.get('dfn', 5.0))
    dfd = float(params.get('dfd', 10.0))
    p = float(params.get('p', 0.5))
    result = float(fdtri(dfn, dfd, p))
    return {'result': {'value': result}}
