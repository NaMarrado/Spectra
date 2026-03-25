import numpy as np
from scipy.stats import bws_test


def handle_bws_test(params, inputs, request_id):
    x = np.array(inputs.get('x', [1, 2, 3]))
    y = np.array(inputs.get('y', [4, 5, 6]))

    statistic, pvalue = bws_test(x, y)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue),
        }
    }
