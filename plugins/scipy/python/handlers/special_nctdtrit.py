from scipy.special import nctdtrit

def handle_special_nctdtrit(params, inputs, request_id):
    df = float(params.get('df', 5.0))
    nc = float(params.get('nc', 1.0))
    p = float(params.get('p', 0.5))
    result = float(nctdtrit(df, nc, p))
    return {'result': {'value': result}}
