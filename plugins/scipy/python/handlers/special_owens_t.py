from scipy.special import owens_t

def handle_special_owens_t(params, inputs, request_id):
    h = float(params.get('h', 0.0))
    a = float(params.get('a', 0.0))
    result = float(owens_t(h, a))
    return {'result': {'value': result}}
