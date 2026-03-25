from scipy.special import nctdtr

def handle_special_nctdtr(params, inputs, request_id):
    df = float(params.get('df', 5.0))
    nc = float(params.get('nc', 1.0))
    t = float(params.get('t', 2.0))
    result = float(nctdtr(df, nc, t))
    return {'result': {'value': result}}
