from scipy.special import nctdtridf

def handle_special_nctdtridf(params, inputs, request_id):
    p = float(params.get('p', 0.5))
    nc = float(params.get('nc', 1.0))
    t = float(params.get('t', 2.0))
    result = float(nctdtridf(p, nc, t))
    return {'result': {'value': result}}
