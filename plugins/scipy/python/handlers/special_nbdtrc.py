from scipy.special import nbdtrc

def handle_special_nbdtrc(params, inputs, request_id):
    k = int(params.get('k', 5))
    n = int(params.get('n', 10))
    p = float(params.get('p', 0.5))
    result = float(nbdtrc(k, n, p))
    return {'result': {'value': result}}
