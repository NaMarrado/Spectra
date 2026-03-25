from scipy.special import sh_jacobi


def handle_special_sh_jacobi_poly(params, inputs, request_id):
    n = int(params['n'])
    p = float(params['p'])
    q = float(params['q'])
    poly = sh_jacobi(n, p, q)
    return {'result': {'coefficients': poly.coef.tolist(), 'degree': int(n)}}
