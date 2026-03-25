from scipy.special import entr

def handle_special_entr(params, inputs, request_id):
    x = float(params.get('x', 0.5))
    result = float(entr(x))
    return {'result': {'value': result}}
