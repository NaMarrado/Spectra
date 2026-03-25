from scipy.special import boxcox1p

def handle_special_boxcox1p(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    lmbd = float(params.get('lmbd', 0.0))
    result = float(boxcox1p(x, lmbd))
    return {'result': {'value': result}}
