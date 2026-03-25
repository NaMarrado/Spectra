from scipy.special import chndtrinc

def handle_special_chndtrinc(params, inputs, request_id):
    x = float(params.get('x', 2.0))
    df = float(params.get('df', 5.0))
    p = float(params.get('p', 0.5))
    result = float(chndtrinc(x, df, p))
    return {'result': {'value': result}}
