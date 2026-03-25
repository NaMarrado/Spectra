from scipy.special import mathieu_odd_coef


def handle_special_mathieu_odd_coef(params, inputs, request_id):
    m = int(params.get('m', 0))
    q = float(params.get('q', 0.0))

    coefficients = mathieu_odd_coef(m, q)

    return {'result': {'coefficients': coefficients.tolist()}}
