from scipy.special import pbwa


def handle_special_pbwa(params, inputs, request_id):
    a = float(params.get('a', 0.0))
    x = float(params.get('x', 0.0))

    value, derivative = pbwa(a, x)

    return {'result': {'value': float(value), 'derivative': float(derivative)}}
