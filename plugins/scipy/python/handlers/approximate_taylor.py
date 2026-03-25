import numpy as np
from scipy.interpolate import approximate_taylor_polynomial


def handle_approximate_taylor(params, inputs, request_id):
    expression = params.get('expression', 'x**2')
    x0 = params.get('x0', 0)
    degree = params.get('degree', 5)
    scale = params.get('scale', 1)

    f = lambda x: eval(expression)

    poly = approximate_taylor_polynomial(f, x0, degree, scale)

    return {
        'result': {
            'coefficients': poly.coef.tolist(),
            'degree': degree,
            'center': float(x0)
        }
    }
