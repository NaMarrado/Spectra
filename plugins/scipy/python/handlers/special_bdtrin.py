from scipy.special import bdtrin

def handle_special_bdtrin(params, inputs, request_id):
    k = int(params.get('k', 5))
    y = float(params.get('y', 0.5))
    p = float(params.get('p', 0.5))
    result = float(bdtrin(k, y, p))
    return {'result': {'value': result}}
