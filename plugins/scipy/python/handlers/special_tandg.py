from scipy.special import tandg

def handle_special_tandg(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    result = float(tandg(x))
    return {'result': {'value': result}}
