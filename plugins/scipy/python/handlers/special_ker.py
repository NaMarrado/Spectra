from scipy.special import ker


def handle_special_ker(params, inputs, request_id):
    x = float(params.get('x', 0.0))

    value = ker(x)

    return {'result': {'value': float(value)}}
