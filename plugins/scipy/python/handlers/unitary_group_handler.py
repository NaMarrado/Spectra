import numpy as np
from scipy.stats import unitary_group


def handle_unitary_group(params, inputs, request_id):
    dim = params.get('dim', 3)
    size = params.get('size', 1)

    dist = unitary_group(dim=dim)
    samples = dist.rvs(size=size)

    if size == 1:
        samples = samples.reshape(1, dim, dim)

    data_real = np.real(samples).tolist()
    data_imag = np.imag(samples).tolist()

    return {
        'result': {
            'data_real': data_real,
            'data_imag': data_imag,
            'shape': list(samples.shape)
        }
    }
