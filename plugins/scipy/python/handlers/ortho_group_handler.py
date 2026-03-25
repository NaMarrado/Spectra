import numpy as np
from scipy.stats import ortho_group


def handle_ortho_group(params, inputs, request_id):
    dim = params.get('dim', 3)
    size = params.get('size', 1)

    dist = ortho_group(dim=dim)
    samples = dist.rvs(size=size)

    if size == 1:
        samples = samples.reshape(1, dim, dim)

    return {
        'result': {
            'data': samples.tolist(),
            'shape': list(samples.shape)
        }
    }
