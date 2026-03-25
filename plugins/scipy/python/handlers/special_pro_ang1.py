from scipy.special import pro_ang1


def handle_special_pro_ang1(params, inputs, request_id):
    m = int(params.get('m', 0))
    n = int(params.get('n', 0))
    c = float(params.get('c', 0.0))
    x = float(params.get('x', 0.0))

    value, derivative = pro_ang1(m, n, c, x)

    return {'result': {'value': float(value), 'derivative': float(derivative)}}
