import numpy as np
from scipy import stats

def handle_ttest_rel(params, inputs, request_id):
    a_data = inputs.get('a', {})
    a = np.array(a_data.get('data', []))

    b_data = inputs.get('b', {})
    b = np.array(b_data.get('data', []))

    alternative = params.get('alternative', 'two-sided')

    statistic, pvalue = stats.ttest_rel(a, b, alternative=alternative)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue)
        }
    }
