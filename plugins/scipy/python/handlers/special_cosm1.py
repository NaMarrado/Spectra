from scipy.special import cosm1

def handle_special_cosm1(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    result = float(cosm1(x))
    return {'result': {'value': result}}
