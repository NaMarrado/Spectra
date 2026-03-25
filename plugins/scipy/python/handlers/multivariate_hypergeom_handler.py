import json
import numpy as np
from scipy.stats import multivariate_hypergeom


def handle_multivariate_hypergeom(params, inputs, request_id):
    operation = params.get('operation', 'sample')
    m_json = params.get('m_json', '[10, 10, 10]')
    n = params.get('n', 5)
    size = params.get('size', 1000)

    m = np.array(json.loads(m_json))

    if operation == 'sample':
        dist = multivariate_hypergeom(m=m, n=n)
        samples = dist.rvs(size=size)
        return {
            'result': {
                'data': samples.tolist(),
                'shape': list(samples.shape)
            }
        }

    elif operation == 'pmf':
        dist = multivariate_hypergeom(m=m, n=n)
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
