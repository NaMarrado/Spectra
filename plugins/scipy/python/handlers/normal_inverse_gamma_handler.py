import numpy as np
from scipy.stats import normal_inverse_gamma


def handle_normal_inverse_gamma(params, inputs, request_id):
    operation = params.get('operation', 'sample')
    loc = params.get('loc', 0)
    variance_shape = params.get('variance_shape', 1)
    variance_scale = params.get('variance_scale', 1)
    size = params.get('size', 1000)

    if operation == 'sample':
        dist = normal_inverse_gamma(mu=loc, lambda_=1, alpha=variance_shape, beta=variance_scale)
        samples = dist.rvs(size=size)
        return {
            'result': {
                'data': samples.tolist(),
                'shape': list(samples.shape)
            }
        }

    elif operation == 'pdf':
        dist = normal_inverse_gamma(mu=loc, lambda_=1, alpha=variance_shape, beta=variance_scale)
        x = np.array(inputs.get('x', []))
        values = dist.pdf(x)
        return {
            'result': {
                'values': values.tolist() if isinstance(values, np.ndarray) else float(values)
            }
        }

    elif operation == 'logpdf':
        dist = normal_inverse_gamma(mu=loc, lambda_=1, alpha=variance_shape, beta=variance_scale)
        x = np.array(inputs.get('x', []))
        values = dist.logpdf(x)
        return {
            'result': {
                'values': values.tolist() if isinstance(values, np.ndarray) else float(values)
            }
        }

    return {'result': {}}
