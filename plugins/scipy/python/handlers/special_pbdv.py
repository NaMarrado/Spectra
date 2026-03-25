from scipy.special import pbdv


def handle_special_pbdv(params, inputs, request_id):
    v = float(params.get('v', 0.0))
    x = float(params.get('x', 0.0))

    value, derivative = pbdv(v, x)

    return {'result': {'value': float(value), 'derivative': float(derivative)}}
