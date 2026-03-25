from scipy.special import chebys


def handle_special_chebys_poly(params, inputs, request_id):
    n = int(params['n'])
    poly = chebys(n)
    return {'result': {'coefficients': poly.coef.tolist(), 'degree': int(n)}}
