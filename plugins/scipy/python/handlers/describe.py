import numpy as np
from scipy import stats

def handle_describe(params, inputs, request_id):
    data_input = inputs.get('data', {})
    data = np.array(data_input.get('data', []))

    result = stats.describe(data)

    return {
        'result': {
            'nobs': int(result.nobs),
            'minmax': [float(result.minmax[0]), float(result.minmax[1])],
            'mean': float(result.mean),
            'variance': float(result.variance),
            'skewness': float(result.skewness),
            'kurtosis': float(result.kurtosis)
        }
    }
