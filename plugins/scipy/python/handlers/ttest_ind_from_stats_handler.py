import numpy as np
from scipy import stats

def handle_ttest_ind_from_stats(params, inputs, request_id):
    mean1 = float(params.get('mean1', 0))
    std1 = float(params.get('std1', 1))
    nobs1 = int(params.get('nobs1', 1))

    mean2 = float(params.get('mean2', 0))
    std2 = float(params.get('std2', 1))
    nobs2 = int(params.get('nobs2', 1))

    alternative = params.get('alternative', 'two-sided')

    statistic, pvalue = stats.ttest_ind_from_stats(mean1, std1, nobs1, mean2, std2, nobs2, alternative=alternative)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue)
        }
    }
