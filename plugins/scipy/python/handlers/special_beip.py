from scipy.special import beip


def handle_special_beip(params, inputs, request_id):
    x = float(params.get('x', 0.0))

    value = beip(x)

    return {'result': {'value': float(value)}}
