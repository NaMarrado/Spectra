from scipy.special import smirnov

def handle_special_smirnov(params, inputs, request_id):
    n = int(params.get('n', 10))
    d = float(params.get('d', 0.1))
    result = float(smirnov(n, d))
    return {'result': {'value': result}}
