from scipy.special import pdtrc

def handle_special_pdtrc(params, inputs, request_id):
    k = int(params.get('k', 5))
    m = float(params.get('m', 2.0))
    result = float(pdtrc(k, m))
    return {'result': {'value': result}}
