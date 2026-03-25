from scipy.special import softplus

def handle_special_softplus(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    result = float(softplus(x))
    return {'result': {'value': result}}
