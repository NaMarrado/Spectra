from scipy.special import pdtrik

def handle_special_pdtrik(params, inputs, request_id):
    p = float(params.get('p', 0.5))
    m = float(params.get('m', 2.0))
    result = float(pdtrik(p, m))
    return {'result': {'value': result}}
