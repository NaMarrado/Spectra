from scipy.special import rel_entr

def handle_special_rel_entr(params, inputs, request_id):
    x = float(params.get('x', 1.0))
    y = float(params.get('y', 1.0))
    result = float(rel_entr(x, y))
    return {'result': {'value': result}}
