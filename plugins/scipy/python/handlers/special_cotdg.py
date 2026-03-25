from scipy.special import cotdg

def handle_special_cotdg(params, inputs, request_id):
    x = float(params.get('x', 45.0))
    result = float(cotdg(x))
    return {'result': {'value': result}}
