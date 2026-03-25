import json
import numpy as np
from scipy.stats import multivariate_t


def handle_multivariate_t(params, inputs, request_id):
    operation = params.get('operation', 'sample')
    loc_json = params.get('loc_json', '[0, 0]')
    shape_json = params.get('shape_json', '[[1, 0], [0, 1]]')
    df = params.get('df', 5)
    size = params.get('size', 1000)

    loc = np.array(json.loads(loc_json))
    shape = np.array(json.loads(shape_json))

    if operation == 'sample':
        dist = multivariate_t(loc=loc, shape=shape, df=df)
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
        dist = multivariate_t(loc=loc, shape=shape, df=df)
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
        dist = multivariate_t(loc=loc, shape=shape, df=df)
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
