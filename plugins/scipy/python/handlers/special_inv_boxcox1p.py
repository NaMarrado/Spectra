from scipy.special import inv_boxcox1p

def handle_special_inv_boxcox1p(params, inputs, request_id):
    y = float(params.get('y', 0.0))
    lmbd = float(params.get('lmbd', 0.0))
    result = float(inv_boxcox1p(y, lmbd))
    return {'result': {'value': result}}
