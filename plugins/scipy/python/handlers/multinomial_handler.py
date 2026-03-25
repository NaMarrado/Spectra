import json
import numpy as np
from scipy.stats import multinomial


def handle_multinomial(params, inputs, request_id):
    operation = params.get('operation', 'sample')
    n = params.get('n', 10)
    p_json = params.get('p_json', '[0.25, 0.25, 0.25, 0.25]')
    size = params.get('size', 1000)

    p = np.array(json.loads(p_json))

    if operation == 'sample':
        dist = multinomial(n=n, p=p)
        samples = dist.rvs(size=size)
        return {
            'result': {
                'data': samples.tolist(),
                'shape': list(samples.shape)
            }
        }

    elif operation == 'pmf':
        dist = multinomial(n=n, p=p)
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
