from scipy.special import chndtr

def handle_special_chndtr(params, inputs, request_id):
    x = float(params.get('x', 2.0))
    df = float(params.get('df', 5.0))
    nc = float(params.get('nc', 1.0))
    result = float(chndtr(x, df, nc))
    return {'result': {'value': result}}
