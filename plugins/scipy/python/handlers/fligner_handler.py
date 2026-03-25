import numpy as np
from scipy import stats

def handle_fligner(params, inputs, request_id):
    sample1_data = inputs.get('sample1', {})
    sample1 = np.array(sample1_data.get('data', []))

    sample2_data = inputs.get('sample2', {})
    sample2 = np.array(sample2_data.get('data', []))

    center = params.get('center', 'median')

    statistic, pvalue = stats.fligner(sample1, sample2, center=center)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue)
        }
    }
