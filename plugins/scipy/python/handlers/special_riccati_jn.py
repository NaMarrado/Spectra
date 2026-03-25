import numpy as np
from scipy.special import riccati_jn


def handle_special_riccati_jn(params, inputs, request_id):
    n = int(params.get('n', 0))
    x = float(params.get('x', 1.0))
    jn, jnp = riccati_jn(n, x)
    return {'result': {'jn': float(jn), 'jnp': float(jnp)}}
