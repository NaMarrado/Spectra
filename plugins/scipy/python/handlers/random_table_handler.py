import json
import numpy as np
from scipy.stats import random_table


def handle_random_table(params, inputs, request_id):
    row_json = params.get('row_json', '[1, 2, 3]')
    col_json = params.get('col_json', '[2, 1, 3]')

    row = np.array(json.loads(row_json))
    col = np.array(json.loads(col_json))

    dist = random_table(row=row, col=col)
    table = dist.rvs()

    return {
        'result': {
            'data': table.tolist(),
            'shape': list(table.shape)
        }
    }
