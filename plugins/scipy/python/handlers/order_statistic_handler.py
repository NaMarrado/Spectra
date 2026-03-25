import numpy as np
from scipy.stats import order_statistic, norm, expon, uniform


def handle_order_statistic(params, inputs, request_id):
    distribution = params.get('distribution', 'norm')
    n = params.get('n', 10)
    k = params.get('k', 1)
    operation = params.get('operation', 'sample')
    num_points = params.get('num_points', 200)

    if distribution == 'norm':
        dist_base = norm
    elif distribution == 'expon':
        dist_base = expon
    elif distribution == 'uniform':
        dist_base = uniform
    else:
        dist_base = norm

    dist = order_statistic(rvs=dist_base.rvs, n=n, k=k, shape=())

    if operation == 'sample':
        samples = dist.rvs(size=100)
        return {
            'result': {
                'data': samples.tolist()
            }
        }

    elif operation == 'pdf':
        x = np.linspace(-5, 5, num_points)
        if distribution == 'expon':
            x = np.linspace(0, 10, num_points)
        y = dist.pdf(x)
        return {
            'result': {
                'x': x.tolist(),
                'y': y.tolist()
            }
        }

    elif operation == 'cdf':
        x = np.linspace(-5, 5, num_points)
        if distribution == 'expon':
            x = np.linspace(0, 10, num_points)
        y = dist.cdf(x)
        return {
            'result': {
                'x': x.tolist(),
                'y': y.tolist()
            }
        }

    return {'result': {}}
