from scipy.special import logit

def handle_special_logit(params, inputs, request_id):
    x = float(params.get('x', 0.5))
    result = float(logit(x))
    return {'result': {'value': result}}
