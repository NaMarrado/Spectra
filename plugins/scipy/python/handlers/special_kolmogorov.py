from scipy.special import kolmogorov

def handle_special_kolmogorov(params, inputs, request_id):
    y = float(params.get('y', 0.1))
    result = float(kolmogorov(y))
    return {'result': {'value': result}}
