from scipy.special import chndtrix

def handle_special_chndtrix(params, inputs, request_id):
    p = float(params.get('p', 0.5))
    df = float(params.get('df', 5.0))
    nc = float(params.get('nc', 1.0))
    result = float(chndtrix(p, df, nc))
    return {'result': {'value': result}}
