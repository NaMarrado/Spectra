from scipy.special import tklmbda

def handle_special_tklmbda(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    lam = float(params.get('lam', 0.0))
    result = float(tklmbda(x, lam))
    return {'result': {'value': result}}
