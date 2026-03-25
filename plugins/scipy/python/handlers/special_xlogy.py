from scipy.special import xlogy

def handle_special_xlogy(params, inputs, request_id):
    x = float(params.get('x', 1.0))
    y = float(params.get('y', 1.0))
    result = float(xlogy(x, y))
    return {'result': {'value': result}}
