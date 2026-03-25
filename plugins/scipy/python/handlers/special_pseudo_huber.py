from scipy.special import pseudo_huber

def handle_special_pseudo_huber(params, inputs, request_id):
    delta = float(params.get('delta', 1.0))
    r = float(params.get('r', 0.0))
    result = float(pseudo_huber(delta, r))
    return {'result': {'value': result}}
