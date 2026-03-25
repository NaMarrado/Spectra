import numpy as np
from scipy import stats

def handle_shapiro(params, inputs, request_id):
    data_input = inputs.get('data', {})
    data = np.array(data_input.get('data', []))

    statistic, pvalue = stats.shapiro(data)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue)
        }
    }
