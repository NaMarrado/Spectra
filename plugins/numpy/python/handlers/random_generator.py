import numpy as np


def handle_random_generator(params, inputs, request_id):
    distribution = params.get('distribution', 'normal')
    size = int(params.get('size', 1000))
    param_1 = float(params.get('param_1', 0.0))
    param_2 = float(params.get('param_2', 1.0))
    seed = params.get('seed', None)

    rng = np.random.default_rng(int(seed) if seed is not None else None)

    if distribution == 'normal':
        data = rng.normal(param_1, param_2, size)
    elif distribution == 'uniform':
        data = rng.uniform(param_1, param_2, size)
    elif distribution == 'poisson':
        data = rng.poisson(param_1, size).astype(float)
    elif distribution == 'exponential':
        data = rng.exponential(param_1 if param_1 > 0 else 1.0, size)
    elif distribution == 'binomial':
        data = rng.binomial(int(param_1) if param_1 > 0 else 10, min(max(param_2, 0), 1), size).astype(float)
    else:
        raise ValueError(f'Unknown distribution: {distribution}')

    return {
        'data': {
            'data': data.tolist(),
            'shape': [size],
            'distribution': distribution,
        }
    }
