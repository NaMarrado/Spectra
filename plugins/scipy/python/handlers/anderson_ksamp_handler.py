import numpy as np
from scipy import stats

def handle_anderson_ksamp(params, inputs, request_id):
    sample1_data = inputs.get('sample1', {})
    sample1 = np.array(sample1_data.get('data', []))

    sample2_data = inputs.get('sample2', {})
    sample2 = np.array(sample2_data.get('data', []))

    result = stats.anderson_ksamp([sample1, sample2])

    return {
        'result': {
            'statistic': float(result.statistic),
            'critical_values': result.critical_values.tolist(),
            'pvalue': float(result.pvalue)
        }
    }
