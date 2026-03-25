import numpy as np
from scipy.stats import fisher_exact


def handle_fisher_exact(params, inputs, request_id):
    table = np.array(inputs.get('table', [[1, 2], [3, 4]]))
    alternative = params.get('alternative', 'two-sided')

    odds_ratio, pvalue = fisher_exact(table, alternative=alternative)

    return {
        'result': {
            'odds_ratio': float(odds_ratio),
            'pvalue': float(pvalue),
        }
    }
