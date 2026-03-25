from scipy.special import nbdtrik

def handle_special_nbdtrik(params, inputs, request_id):
    y = float(params.get('y', 0.5))
    n = int(params.get('n', 10))
    p = float(params.get('p', 0.5))
    result = float(nbdtrik(y, n, p))
    return {'result': {'value': result}}
