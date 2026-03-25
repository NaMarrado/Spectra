import numpy as np
from scipy.stats import brunnermunzel


def handle_brunnermunzel(params, inputs, request_id):
    x = np.array(inputs.get('x', [1, 2, 3]))
    y = np.array(inputs.get('y', [4, 5, 6]))
    alternative = params.get('alternative', 'two-sided')

    statistic, pvalue = brunnermunzel(x, y, alternative=alternative)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue),
        }
    }
