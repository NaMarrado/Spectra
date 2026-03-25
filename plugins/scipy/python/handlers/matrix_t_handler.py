import json
import numpy as np
from scipy.stats import matrix_t


def handle_matrix_t(params, inputs, request_id):
    operation = params.get('operation', 'sample')
    df = params.get('df', 5)
    mean_json = params.get('mean_json', '[[0, 0], [0, 0]]')
    rowcov_json = params.get('rowcov_json', '[[1, 0], [0, 1]]')
    colcov_json = params.get('colcov_json', '[[1, 0], [0, 1]]')
    size = params.get('size', 100)

    mean = np.array(json.loads(mean_json))
    rowcov = np.array(json.loads(rowcov_json))
    colcov = np.array(json.loads(colcov_json))

    if operation == 'sample':
        dist = matrix_t(df=df, loc=mean, rowcov=rowcov, colcov=colcov)
        samples = dist.rvs(size=size)
        return {
            'result': {
                'data': samples.tolist(),
                'shape': list(samples.shape)
            }
        }

    elif operation == 'pdf':
        dist = matrix_t(df=df, loc=mean, rowcov=rowcov, colcov=colcov)
        x = np.array(inputs.get('x', []))
        values = dist.pdf(x)
        return {
            'result': {
                'values': values.tolist() if isinstance(values, np.ndarray) else float(values)
            }
        }

    elif operation == 'logpdf':
        dist = matrix_t(df=df, loc=mean, rowcov=rowcov, colcov=colcov)
        x = np.array(inputs.get('x', []))
        values = dist.logpdf(x)
        return {
            'result': {
                'values': values.tolist() if isinstance(values, np.ndarray) else float(values)
            }
        }

    return {'result': {}}
