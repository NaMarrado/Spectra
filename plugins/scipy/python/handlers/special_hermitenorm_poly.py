from scipy.special import hermitenorm


def handle_special_hermitenorm_poly(params, inputs, request_id):
    n = int(params['n'])
    poly = hermitenorm(n)
    return {'result': {'coefficients': poly.coef.tolist(), 'degree': int(n)}}
