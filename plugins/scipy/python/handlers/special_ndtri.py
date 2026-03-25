from scipy.special import ndtri

def handle_special_ndtri(params, inputs, request_id):
    y = float(params.get('y', 0.5))
    result = float(ndtri(y))
    return {'result': {'value': result}}
