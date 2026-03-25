from scipy.special import inv_boxcox

def handle_special_inv_boxcox_special(params, inputs, request_id):
    y = float(params.get('y', 1.0))
    lmbd = float(params.get('lmbd', 0.0))
    result = float(inv_boxcox(y, lmbd))
    return {'result': {'value': result}}
