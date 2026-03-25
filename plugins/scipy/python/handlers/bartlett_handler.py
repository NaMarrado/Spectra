import numpy as np
from scipy import stats

def handle_bartlett(params, inputs, request_id):
    sample1_data = inputs.get('sample1', {})
    sample1 = np.array(sample1_data.get('data', []))

    sample2_data = inputs.get('sample2', {})
    sample2 = np.array(sample2_data.get('data', []))

    statistic, pvalue = stats.bartlett(sample1, sample2)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue)
        }
    }
