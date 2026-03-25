import numpy as np
from scipy.stats import dpareto_lognorm


def handle_dpareto_lognorm(params, inputs, request_id):
    operation = params.get('operation', 'sample')
    alpha = params.get('alpha', 1)
    beta = params.get('beta', 1)
    size = params.get('size', 1000)
    num_points = params.get('num_points', 200)

    if operation == 'sample':
        dist = dpareto_lognorm(a=alpha, b=beta)
        samples = dist.rvs(size=size)
        return {
            'result': {
                'data': samples.tolist()
            }
        }

    elif operation == 'pdf':
        dist = dpareto_lognorm(a=alpha, b=beta)
        x = np.linspace(0.01, 10, num_points)
        y = dist.pdf(x)
        return {
            'result': {
                'x': x.tolist(),
                'y': y.tolist()
            }
        }

    elif operation == 'cdf':
        dist = dpareto_lognorm(a=alpha, b=beta)
        x = np.linspace(0.01, 10, num_points)
        y = dist.cdf(x)
        return {
            'result': {
                'x': x.tolist(),
                'y': y.tolist()
            }
        }

    elif operation == 'logpdf':
        dist = dpareto_lognorm(a=alpha, b=beta)
        x = np.linspace(0.01, 10, num_points)
        y = dist.logpdf(x)
        return {
            'result': {
                'x': x.tolist(),
                'y': y.tolist()
            }
        }

    return {'result': {}}
