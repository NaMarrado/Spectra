from scipy.special import cosdg

def handle_special_cosdg(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    result = float(cosdg(x))
    return {'result': {'value': result}}
