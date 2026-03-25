from scipy.special import chndtridf

def handle_special_chndtridf(params, inputs, request_id):
    x = float(params.get('x', 2.0))
    p = float(params.get('p', 0.5))
    nc = float(params.get('nc', 1.0))
    result = float(chndtridf(x, p, nc))
    return {'result': {'value': result}}
