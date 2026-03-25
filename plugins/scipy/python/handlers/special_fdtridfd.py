from scipy.special import fdtridfd

def handle_special_fdtridfd(params, inputs, request_id):
    dfn = float(params.get('dfn', 5.0))
    p = float(params.get('p', 0.5))
    x = float(params.get('x', 2.0))
    result = float(fdtridfd(dfn, p, x))
    return {'result': {'value': result}}
