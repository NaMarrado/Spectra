from scipy.special import kei


def handle_special_kei(params, inputs, request_id):
    x = float(params.get('x', 0.0))

    value = kei(x)

    return {'result': {'value': float(value)}}
