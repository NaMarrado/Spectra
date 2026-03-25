from scipy.special import chebyu


def handle_special_chebyu_poly(params, inputs, request_id):
    n = int(params['n'])
    poly = chebyu(n)
    return {'result': {'coefficients': poly.coef.tolist(), 'degree': int(n)}}
