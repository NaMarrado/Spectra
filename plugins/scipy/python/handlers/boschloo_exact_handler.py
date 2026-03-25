import numpy as np
from scipy.stats import boschloo_exact


def handle_boschloo_exact(params, inputs, request_id):
    table = np.array(inputs.get('table', [[1, 2], [3, 4]]))
    alternative = params.get('alternative', 'two-sided')

    statistic, pvalue = boschloo_exact(table, alternative=alternative)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue),
        }
    }
