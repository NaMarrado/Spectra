from scipy.special import kerp


def handle_special_kerp(params, inputs, request_id):
    x = float(params.get('x', 0.0))

    value = kerp(x)

    return {'result': {'value': float(value)}}
