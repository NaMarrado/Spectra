from scipy.special import nrdtrisd

def handle_special_nrdtrisd(params, inputs, request_id):
    p = float(params.get('p', 0.5))
    x = float(params.get('x', 1.0))
    mn = float(params.get('mn', 0.0))
    result = float(nrdtrisd(p, x, mn))
    return {'result': {'value': result}}
