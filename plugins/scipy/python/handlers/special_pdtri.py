from scipy.special import pdtri

def handle_special_pdtri(params, inputs, request_id):
    k = int(params.get('k', 5))
    p = float(params.get('p', 0.5))
    result = float(pdtri(k, p))
    return {'result': {'value': result}}
