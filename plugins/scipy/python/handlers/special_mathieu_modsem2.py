from scipy.special import mathieu_modsem2


def handle_special_mathieu_modsem2(params, inputs, request_id):
    m = int(params.get('m', 0))
    q = float(params.get('q', 0.0))
    x = float(params.get('x', 0.0))

    value, derivative = mathieu_modsem2(m, q, x)

    return {'result': {'value': float(value), 'derivative': float(derivative)}}
