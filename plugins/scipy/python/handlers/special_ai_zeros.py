import numpy as np
from scipy.special import ai_zeros


def handle_special_ai_zeros(params, inputs, request_id):
    nt = int(params.get('nt', 10))
    ai_z, ai_zp, bi_z, bi_zp = ai_zeros(nt)
    return {'result': {'ai_zeros': ai_z.tolist(), 'ai_zeros_prime': ai_zp.tolist(), 'bi_zeros': bi_z.tolist(), 'bi_zeros_prime': bi_zp.tolist()}}
