import numpy as np
from scipy import stats

def handle_mannwhitneyu(params, inputs, request_id):
    x_data = inputs.get('x', {})
    x = np.array(x_data.get('data', []))

    y_data = inputs.get('y', {})
    y = np.array(y_data.get('data', []))

    alternative = params.get('alternative', 'two-sided')

    statistic, pvalue = stats.mannwhitneyu(x, y, alternative=alternative)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue)
        }
    }
