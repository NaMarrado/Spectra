from scipy.special import pdtr

def handle_special_pdtr(params, inputs, request_id):
    k = int(params.get('k', 5))
    m = float(params.get('m', 2.0))
    result = float(pdtr(k, m))
    return {'result': {'value': result}}
