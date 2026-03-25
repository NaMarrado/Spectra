from scipy.special import expm1

def handle_special_expm1_special(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    result = float(expm1(x))
    return {'result': {'value': result}}
