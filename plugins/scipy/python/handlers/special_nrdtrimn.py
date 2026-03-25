from scipy.special import nrdtrimn

def handle_special_nrdtrimn(params, inputs, request_id):
    p = float(params.get('p', 0.5))
    x = float(params.get('x', 1.0))
    std = float(params.get('std', 1.0))
    result = float(nrdtrimn(p, x, std))
    return {'result': {'value': result}}
