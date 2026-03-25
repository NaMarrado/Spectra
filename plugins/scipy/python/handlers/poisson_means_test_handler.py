import numpy as np
from scipy.stats import poisson_means_test


def handle_poisson_means_test(params, inputs, request_id):
    k1 = int(params.get('k1', 5))
    n1 = int(params.get('n1', 10))
    k2 = int(params.get('k2', 8))
    n2 = int(params.get('n2', 12))
    alternative = params.get('alternative', 'two-sided')

    statistic, pvalue = poisson_means_test(k1, n1, k2, n2, alternative=alternative)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue),
        }
    }
