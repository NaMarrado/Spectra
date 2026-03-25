from scipy.special import boxcox

def handle_special_boxcox_special(params, inputs, request_id):
    x = float(params.get('x', 1.0))
    lmbd = float(params.get('lmbd', 0.0))
    result = float(boxcox(x, lmbd))
    return {'result': {'value': result}}
