from scipy.special import sh_chebyt


def handle_special_sh_chebyt_poly(params, inputs, request_id):
    n = int(params['n'])
    poly = sh_chebyt(n)
    return {'result': {'coefficients': poly.coef.tolist(), 'degree': int(n)}}
