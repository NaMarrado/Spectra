from scipy.special import mathieu_a


def handle_special_mathieu_a(params, inputs, request_id):
    m = int(params.get('m', 0))
    q = float(params.get('q', 0.0))

    value = mathieu_a(m, q)

    return {'result': {'value': float(value)}}
