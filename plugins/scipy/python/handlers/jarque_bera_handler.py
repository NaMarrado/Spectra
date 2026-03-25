import numpy as np
from scipy import stats

def handle_jarque_bera(params, inputs, request_id):
    data_input = inputs.get('data', {})
    data = np.array(data_input.get('data', []))

    statistic, pvalue = stats.jarque_bera(data)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue)
        }
    }
