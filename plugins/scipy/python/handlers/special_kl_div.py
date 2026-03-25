from scipy.special import kl_div

def handle_special_kl_div(params, inputs, request_id):
    x = float(params.get('x', 1.0))
    y = float(params.get('y', 1.0))
    result = float(kl_div(x, y))
    return {'result': {'value': result}}
