from scipy.special import pbvv


def handle_special_pbvv(params, inputs, request_id):
    v = float(params.get('v', 0.0))
    x = float(params.get('x', 0.0))

    value, derivative = pbvv(v, x)

    return {'result': {'value': float(value), 'derivative': float(derivative)}}
