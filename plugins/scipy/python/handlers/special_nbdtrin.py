from scipy.special import nbdtrin

def handle_special_nbdtrin(params, inputs, request_id):
    k = int(params.get('k', 5))
    y = float(params.get('y', 0.5))
    p = float(params.get('p', 0.5))
    result = float(nbdtrin(k, y, p))
    return {'result': {'value': result}}
