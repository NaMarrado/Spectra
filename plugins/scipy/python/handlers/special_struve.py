from scipy.special import struve


def handle_special_struve(params, inputs, request_id):
    v = float(params.get('v', 0.0))
    x = float(params.get('x', 0.0))

    value = struve(v, x)

    return {'result': {'value': float(value)}}
