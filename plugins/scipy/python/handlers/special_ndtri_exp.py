from scipy.special import ndtri_exp

def handle_special_ndtri_exp(params, inputs, request_id):
    y = float(params.get('y', 0.5))
    result = float(ndtri_exp(y))
    return {'result': {'value': result}}
