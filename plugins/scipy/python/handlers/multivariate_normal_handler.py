import json
import numpy as np
from scipy.stats import multivariate_normal


def handle_multivariate_normal(params, inputs, request_id):
    operation = params.get('operation', 'sample')
    mean_json = params.get('mean_json', '[0, 0]')
    cov_json = params.get('cov_json', '[[1, 0], [0, 1]]')
    size = params.get('size', 1000)

    mean = np.array(json.loads(mean_json))
    cov = np.array(json.loads(cov_json))

    if operation == 'sample':
        dist = multivariate_normal(mean=mean, cov=cov)
        samples = dist.rvs(size=size)
        if size == 1:
            samples = samples.reshape(1, -1)
        return {
            'result': {
                'data': samples.tolist(),
                'shape': list(samples.shape)
            }
        }

    elif operation == 'pdf':
        dist = multivariate_normal(mean=mean, cov=cov)
        points = np.array(inputs.get('points', []))
        if points.ndim == 1:
            points = points.reshape(1, -1)
        values = dist.pdf(points)
        return {
            'result': {
                'values': values.tolist()
            }
        }

    elif operation == 'logpdf':
        dist = multivariate_normal(mean=mean, cov=cov)
        points = np.array(inputs.get('points', []))
        if points.ndim == 1:
            points = points.reshape(1, -1)
        values = dist.logpdf(points)
        return {
            'result': {
                'values': values.tolist()
            }
        }

    return {'result': {}}
