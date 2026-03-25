import numpy as np
from scipy.stats import median_test


def handle_median_test(params, inputs, request_id):
    sample1 = np.array(inputs.get('sample1', [1, 2, 3]))
    sample2 = np.array(inputs.get('sample2', [4, 5, 6]))

    statistic, pvalue, median, contingency_table = median_test(sample1, sample2)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue),
            'median': float(median),
            'contingency_table': contingency_table.tolist(),
        }
    }
