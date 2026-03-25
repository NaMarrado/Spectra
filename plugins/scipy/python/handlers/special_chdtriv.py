from scipy.special import chdtriv

def handle_special_chdtriv(params, inputs, request_id):
    p = float(params.get('p', 0.5))
    x = float(params.get('x', 2.0))
    result = float(chdtriv(p, x))
    return {'result': {'value': result}}
