from scipy.special import bdtrik

def handle_special_bdtrik(params, inputs, request_id):
    y = float(params.get('y', 0.5))
    n = int(params.get('n', 10))
    p = float(params.get('p', 0.5))
    result = float(bdtrik(y, n, p))
    return {'result': {'value': result}}
