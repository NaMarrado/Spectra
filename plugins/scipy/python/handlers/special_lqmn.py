from scipy.special import lqmn


def handle_special_lqmn(params, inputs, request_id):
    m = int(params['m'])
    n = int(params['n'])
    z = complex(params.get('z_real', 0) + 1j * params.get('z_imag', 0))
    lq, lqd = lqmn(m, n, z)
    return {'result': {'lq': [[complex(v).real, complex(v).imag] for row in lq for v in row], 'lqd': [[complex(v).real, complex(v).imag] for row in lqd for v in row]}}
