from scipy.special import chebyt


def handle_special_chebyt_poly(params, inputs, request_id):
    n = int(params['n'])
    poly = chebyt(n)
    return {'result': {'coefficients': poly.coef.tolist(), 'degree': int(n)}}
