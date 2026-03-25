from scipy.special import modstruve


def handle_special_modstruve(params, inputs, request_id):
    v = float(params.get('v', 0.0))
    x = float(params.get('x', 0.0))

    value = modstruve(v, x)

    return {'result': {'value': float(value)}}
