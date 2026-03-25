from scipy.special import mathieu_even_coef


def handle_special_mathieu_even_coef(params, inputs, request_id):
    m = int(params.get('m', 0))
    q = float(params.get('q', 0.0))

    coefficients = mathieu_even_coef(m, q)

    return {'result': {'coefficients': coefficients.tolist()}}
