from scipy.special import nctdtrinc

def handle_special_nctdtrinc(params, inputs, request_id):
    df = float(params.get('df', 5.0))
    p = float(params.get('p', 0.5))
    t = float(params.get('t', 2.0))
    result = float(nctdtrinc(df, p, t))
    return {'result': {'value': result}}
