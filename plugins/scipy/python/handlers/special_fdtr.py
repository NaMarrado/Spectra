from scipy.special import fdtr

def handle_special_fdtr(params, inputs, request_id):
    dfn = float(params.get('dfn', 5.0))
    dfd = float(params.get('dfd', 10.0))
    x = float(params.get('x', 2.0))
    result = float(fdtr(dfn, dfd, x))
    return {'result': {'value': result}}
