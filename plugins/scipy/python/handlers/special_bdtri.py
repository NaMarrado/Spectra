from scipy.special import bdtri

def handle_special_bdtri(params, inputs, request_id):
    k = int(params.get('k', 5))
    n = int(params.get('n', 10))
    y = float(params.get('y', 0.5))
    result = float(bdtri(k, n, y))
    return {'result': {'value': result}}
