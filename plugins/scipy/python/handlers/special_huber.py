from scipy.special import huber

def handle_special_huber(params, inputs, request_id):
    delta = float(params.get('delta', 1.0))
    r = float(params.get('r', 0.0))
    result = float(huber(delta, r))
    return {'result': {'value': result}}
