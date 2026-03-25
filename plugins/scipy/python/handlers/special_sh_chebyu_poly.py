from scipy.special import sh_chebyu


def handle_special_sh_chebyu_poly(params, inputs, request_id):
    n = int(params['n'])
    poly = sh_chebyu(n)
    return {'result': {'coefficients': poly.coef.tolist(), 'degree': int(n)}}
