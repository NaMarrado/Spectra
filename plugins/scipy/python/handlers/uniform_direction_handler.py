import numpy as np
from scipy.stats import uniform_direction


def handle_uniform_direction(params, inputs, request_id):
    dim = params.get('dim', 3)
    size = params.get('size', 100)

    dist = uniform_direction(dim=dim)
    samples = dist.rvs(size=size)

    if size == 1:
        samples = samples.reshape(1, -1)

    return {
        'result': {
            'data': samples.tolist(),
            'shape': list(samples.shape)
        }
    }
