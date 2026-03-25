from scipy.special import smirnovi

def handle_special_smirnovi(params, inputs, request_id):
    n = int(params.get('n', 10))
    p = float(params.get('p', 0.5))
    result = float(smirnovi(n, p))
    return {'result': {'value': result}}
