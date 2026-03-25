import numpy as np
from scipy import stats

def handle_spearmanr(params, inputs, request_id):
    x_data = inputs.get('x', {})
    x = np.array(x_data.get('data', []))

    y_data = inputs.get('y', {})
    y = np.array(y_data.get('data', []))

    statistic, pvalue = stats.spearmanr(x, y)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue),
            'correlation': 'spearman'
        }
    }
