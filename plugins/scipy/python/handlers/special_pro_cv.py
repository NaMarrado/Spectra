from scipy.special import pro_cv


def handle_special_pro_cv(params, inputs, request_id):
    m = int(params.get('m', 0))
    n = int(params.get('n', 0))
    c = float(params.get('c', 0.0))

    value = pro_cv(m, n, c)

    return {'result': {'value': float(value)}}
