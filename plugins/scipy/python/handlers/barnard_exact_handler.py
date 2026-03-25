import numpy as np
from scipy.stats import barnard_exact


def handle_barnard_exact(params, inputs, request_id):
    table = np.array(inputs.get('table', [[1, 2], [3, 4]]))
    alternative = params.get('alternative', 'two-sided')

    statistic, pvalue = barnard_exact(table, alternative=alternative)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue),
        }
    }
