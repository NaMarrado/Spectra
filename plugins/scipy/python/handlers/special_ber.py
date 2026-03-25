from scipy.special import ber


def handle_special_ber(params, inputs, request_id):
    x = float(params.get('x', 0.0))

    value = ber(x)

    return {'result': {'value': float(value)}}
