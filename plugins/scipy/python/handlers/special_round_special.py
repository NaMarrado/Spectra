from scipy.special import round

def handle_special_round_special(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    result = float(round(x))
    return {'result': {'value': result}}
