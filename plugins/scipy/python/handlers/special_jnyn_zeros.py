import numpy as np
from scipy.special import jnyn_zeros


def handle_special_jnyn_zeros(params, inputs, request_id):
    n = int(params.get('n', 0))
    nt = int(params.get('nt', 10))
    result = jnyn_zeros(n, nt)
    jn_z, yn_z = result
    return {'result': {'jn_zeros': jn_z.tolist(), 'yn_zeros': yn_z.tolist()}}
