import numpy as np
from scipy.stats import binomtest


def handle_binomtest(params, inputs, request_id):
    k = int(params.get('k', 5))
    n = int(params.get('n', 10))
    p = float(params.get('p', 0.5))
    alternative = params.get('alternative', 'two-sided')

    res = binomtest(k, n, p, alternative=alternative)

    return {
        'result': {
            'statistic': float(res.statistic),
            'pvalue': float(res.pvalue),
            'proportion_estimate': float(res.proportion_estimate),
            'ci_low': float(res.proportion_ci(confidence_level=0.95)[0]),
            'ci_high': float(res.proportion_ci(confidence_level=0.95)[1]),
        }
    }
