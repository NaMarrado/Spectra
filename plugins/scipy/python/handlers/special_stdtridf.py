from scipy.special import stdtridf

def handle_special_stdtridf(params, inputs, request_id):
    p = float(params.get('p', 0.5))
    t = float(params.get('t', 0.0))
    result = float(stdtridf(p, t))
    return {'result': {'value': result}}
