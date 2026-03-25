import numpy as np
from scipy.special import jnjnp_zeros


def handle_special_jnjnp_zeros(params, inputs, request_id):
    nt = int(params.get('nt', 10))
    result = jnjnp_zeros(nt)
    return {'result': {'zeros': result.tolist()}}
