from scipy.special import bdtrc

def handle_special_bdtrc(params, inputs, request_id):
    k = int(params.get('k', 5))
    n = int(params.get('n', 10))
    p = float(params.get('p', 0.5))
    result = float(bdtrc(k, n, p))
    return {'result': {'value': result}}
