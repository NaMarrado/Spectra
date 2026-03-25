from scipy.special import nbdtri

def handle_special_nbdtri(params, inputs, request_id):
    k = int(params.get('k', 5))
    n = int(params.get('n', 10))
    y = float(params.get('y', 0.5))
    result = float(nbdtri(k, n, y))
    return {'result': {'value': result}}
