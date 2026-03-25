import numpy as np
from scipy.stats import alexandergovern


def handle_alexandergovern(params, inputs, request_id):
    sample1 = np.array(inputs.get('sample1', [1, 2, 3]))
    sample2 = np.array(inputs.get('sample2', [4, 5, 6]))

    statistic, pvalue = alexandergovern(sample1, sample2)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue),
        }
    }
