from scipy.special import obl_rad2_cv


def handle_special_obl_rad2_cv(params, inputs, request_id):
    m = int(params.get('m', 0))
    n = int(params.get('n', 0))
    c = float(params.get('c', 0.0))
    cv = float(params.get('cv', 0.0))
    x = float(params.get('x', 0.0))

    value, derivative = obl_rad2_cv(m, n, c, cv, x)

    return {'result': {'value': float(value), 'derivative': float(derivative)}}
