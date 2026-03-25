import numpy as np
from scipy import stats

def handle_normaltest(params, inputs, request_id):
    data_input = inputs.get('data', {})
    data = np.array(data_input.get('data', []))

    statistic, pvalue = stats.normaltest(data)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue)
        }
    }
