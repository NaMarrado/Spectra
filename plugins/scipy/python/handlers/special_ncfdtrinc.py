from scipy.special import ncfdtrinc

def handle_special_ncfdtrinc(params, inputs, request_id):
    dfn = float(params.get('dfn', 5.0))
    dfd = float(params.get('dfd', 10.0))
    p = float(params.get('p', 0.5))
    f = float(params.get('f', 2.0))
    result = float(ncfdtrinc(dfn, dfd, p, f))
    return {'result': {'value': result}}
