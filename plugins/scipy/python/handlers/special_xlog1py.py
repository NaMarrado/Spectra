from scipy.special import xlog1py

def handle_special_xlog1py(params, inputs, request_id):
    x = float(params.get('x', 1.0))
    y = float(params.get('y', 1.0))
    result = float(xlog1py(x, y))
    return {'result': {'value': result}}
