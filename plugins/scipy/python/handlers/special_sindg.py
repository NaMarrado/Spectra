from scipy.special import sindg

def handle_special_sindg(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    result = float(sindg(x))
    return {'result': {'value': result}}
