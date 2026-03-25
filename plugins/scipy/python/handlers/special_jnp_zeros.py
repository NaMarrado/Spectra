import numpy as np
from scipy.special import jnp_zeros


def handle_special_jnp_zeros(params, inputs, request_id):
    n = int(params.get('n', 0))
    nt = int(params.get('nt', 10))
    result = jnp_zeros(n, nt)
    return {'result': {'zeros': result.tolist()}}
