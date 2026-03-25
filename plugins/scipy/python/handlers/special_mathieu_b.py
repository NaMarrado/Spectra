from scipy.special import mathieu_b


def handle_special_mathieu_b(params, inputs, request_id):
    m = int(params.get('m', 0))
    q = float(params.get('q', 0.0))

    value = mathieu_b(m, q)

    return {'result': {'value': float(value)}}
