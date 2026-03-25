from scipy.special import agm

def handle_special_agm(params, inputs, request_id):
    a = float(params.get('a', 1.0))
    b = float(params.get('b', 1.0))
    result = float(agm(a, b))
    return {'result': {'value': result}}
