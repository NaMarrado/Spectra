from scipy.special import lqn


def handle_special_lqn(params, inputs, request_id):
    n = int(params['n'])
    z = complex(params.get('z_real', 0) + 1j * params.get('z_imag', 0))
    lq, lqd = lqn(n, z)
    return {'result': {'lq': [complex(v).real + 1j * complex(v).imag for v in lq], 'lqd': [complex(v).real + 1j * complex(v).imag for v in lqd]}}
