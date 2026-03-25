import numpy as np
from scipy import stats

def handle_wilcoxon(params, inputs, request_id):
    x_data = inputs.get('x', {})
    x = np.array(x_data.get('data', []))

    y_data = inputs.get('y_data', {})
    y = None
    if y_data:
        y = np.array(y_data.get('data', []))

    alternative = params.get('alternative', 'two-sided')
    method = params.get('method', 'auto')

    if y is not None:
        statistic, pvalue = stats.wilcoxon(x, y, alternative=alternative, method=method)
    else:
        statistic, pvalue = stats.wilcoxon(x, alternative=alternative, method=method)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue)
        }
    }
