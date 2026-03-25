import json
import numpy as np
from scipy.stats import dirichlet_multinomial


def handle_dirichlet_multinomial(params, inputs, request_id):
    operation = params.get('operation', 'sample')
    alpha_json = params.get('alpha_json', '[1, 1, 1]')
    n = params.get('n', 10)
    size = params.get('size', 1000)

    alpha = np.array(json.loads(alpha_json))

    if operation == 'sample':
        dist = dirichlet_multinomial(alpha=alpha, n=n)
        samples = dist.rvs(size=size)
        return {
            'result': {
                'data': samples.tolist(),
                'shape': list(samples.shape)
            }
        }

    elif operation == 'pmf':
        dist = dirichlet_multinomial(alpha=alpha, n=n)
        x = np.array(inputs.get('x', []))
        if x.ndim == 1:
            x = x.reshape(1, -1)
        values = dist.pmf(x)
        return {
            'result': {
                'values': values.tolist()
            }
        }

    return {'result': {}}
