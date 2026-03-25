import numpy as np
from scipy.special import bi_zeros


def handle_special_bi_zeros(params, inputs, request_id):
    nt = int(params.get('nt', 10))
    bi_z, bi_zp = bi_zeros(nt)
    return {'result': {'bi_zeros': bi_z.tolist(), 'bi_zeros_prime': bi_zp.tolist()}}
