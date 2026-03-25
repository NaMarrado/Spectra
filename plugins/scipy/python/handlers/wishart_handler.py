import json
import numpy as np
from scipy.stats import wishart


def handle_wishart(params, inputs, request_id):
    operation = params.get('operation', 'sample')
    df = params.get('df', 5)
    scale_json = params.get('scale_json', '[[1, 0], [0, 1]]')
    size = params.get('size', 100)

    scale = np.array(json.loads(scale_json))

    if operation == 'sample':
        dist = wishart(df=df, scale=scale)
        samples = dist.rvs(size=size)
        return {
            'result': {
                'data': samples.tolist(),
                'shape': list(samples.shape)
            }
        }

    elif operation == 'pdf':
        dist = wishart(df=df, scale=scale)
        x = np.array(inputs.get('x', []))
        values = dist.pdf(x)
        return {
            'result': {
                'values': values.tolist() if isinstance(values, np.ndarray) else float(values)
            }
        }

    elif operation == 'logpdf':
        dist = wishart(df=df, scale=scale)
        x = np.array(inputs.get('x', []))
        values = dist.logpdf(x)
        return {
            'result': {
                'values': values.tolist() if isinstance(values, np.ndarray) else float(values)
            }
        }

    return {'result': {}}
