from scipy.special import berp


def handle_special_berp(params, inputs, request_id):
    x = float(params.get('x', 0.0))

    value = berp(x)

    return {'result': {'value': float(value)}}
