import json
import numpy as np
from scipy.stats import dirichlet


def handle_dirichlet(params, inputs, request_id):
    operation = params.get('operation', 'sample')
    alpha_json = params.get('alpha_json', '[1, 1, 1]')
    size = params.get('size', 1000)

    alpha = np.array(json.loads(alpha_json))

    if operation == 'sample':
        dist = dirichlet(alpha=alpha)
        samples = dist.rvs(size=size)
        return {
            'result': {
                'data': samples.tolist(),
                'shape': list(samples.shape)
            }
        }

    elif operation == 'pdf':
        dist = dirichlet(alpha=alpha)
        x = np.array(inputs.get('x', []))
        if x.ndim == 1:
            x = x.reshape(1, -1)
        values = dist.pdf(x)
        return {
            'result': {
                'values': values.tolist()
            }
        }

    elif operation == 'logpdf':
        dist = dirichlet(alpha=alpha)
        x = np.array(inputs.get('x', []))
        if x.ndim == 1:
            x = x.reshape(1, -1)
        values = dist.logpdf(x)
        return {
            'result': {
                'values': values.tolist()
            }
        }

    return {'result': {}}
