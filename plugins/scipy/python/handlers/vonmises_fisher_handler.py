import json
import numpy as np
from scipy.stats import vonmises_fisher


def handle_vonmises_fisher(params, inputs, request_id):
    operation = params.get('operation', 'sample')
    mu_json = params.get('mu_json', '[1, 0, 0]')
    kappa = params.get('kappa', 1)
    size = params.get('size', 100)

    mu = np.array(json.loads(mu_json))
    mu = mu / np.linalg.norm(mu)

    if operation == 'sample':
        dist = vonmises_fisher(mu=mu, kappa=kappa)
        samples = dist.rvs(size=size)
        return {
            'result': {
                'data': samples.tolist(),
                'shape': list(samples.shape)
            }
        }

    elif operation == 'pdf':
        dist = vonmises_fisher(mu=mu, kappa=kappa)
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
        dist = vonmises_fisher(mu=mu, kappa=kappa)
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
