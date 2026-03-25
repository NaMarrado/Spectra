import numpy as np
from scipy import stats

def handle_anderson(params, inputs, request_id):
    data_input = inputs.get('data', {})
    data = np.array(data_input.get('data', []))

    dist = params.get('dist', 'norm')

    result = stats.anderson(data, dist=dist)

    return {
        'result': {
            'statistic': float(result.statistic),
            'critical_values': result.critical_values.tolist(),
            'significance_level': result.significance_level.tolist()
        }
    }
