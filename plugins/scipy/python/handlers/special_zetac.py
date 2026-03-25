from scipy.special import zetac

def handle_special_zetac(params, inputs, request_id):
    x = float(params.get('x', 2.0))
    result = float(zetac(x))
    return {'result': {'value': result}}
