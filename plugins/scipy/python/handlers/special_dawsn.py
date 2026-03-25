from scipy.special import dawsn

def handle_special_dawsn(params, inputs, request_id):
    x = float(params.get('x', 0.0))
    result = float(dawsn(x))
    return {'result': {'value': result}}
