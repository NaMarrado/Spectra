from scipy.special import keip


def handle_special_keip(params, inputs, request_id):
    x = float(params.get('x', 0.0))

    value = keip(x)

    return {'result': {'value': float(value)}}
