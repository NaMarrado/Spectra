import numpy as np
from scipy.stats import dunnett


def handle_dunnett(params, inputs, request_id):
    sample1 = np.array(inputs.get('sample1', [1, 2, 3]))
    control = np.array(inputs.get('control', [4, 5, 6]))
    alternative = params.get('alternative', 'two-sided')

    statistic, pvalue = dunnett(sample1, control, alternative=alternative)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue),
        }
    }
