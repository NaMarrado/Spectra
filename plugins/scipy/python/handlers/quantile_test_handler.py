import numpy as np
from scipy.stats import quantile_test


def handle_quantile_test(params, inputs, request_id):
    data = np.array(inputs.get('data', [1, 2, 3, 4, 5]))
    q = float(params.get('q', 0.5))
    p = float(params.get('p', 0.5))
    alternative = params.get('alternative', 'two-sided')

    statistic, pvalue, quantile = quantile_test(
        data, q=q, p=p, alternative=alternative
    )

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue),
            'quantile': float(quantile),
        }
    }
