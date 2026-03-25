import numpy as np
from scipy.stats import friedmanchisquare


def handle_friedmanchisquare(params, inputs, request_id):
    sample1 = np.array(inputs.get('sample1', [1, 2, 3]))
    sample2 = np.array(inputs.get('sample2', [4, 5, 6]))
    sample3 = np.array(inputs.get('sample3', [7, 8, 9]))

    statistic, pvalue = friedmanchisquare(sample1, sample2, sample3)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue),
        }
    }
