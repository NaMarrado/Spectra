import numpy as np
from scipy.stats import tukey_hsd


def handle_tukey_hsd(params, inputs, request_id):
    group1 = np.array(inputs.get('group1', [1, 2, 3]))
    group2 = np.array(inputs.get('group2', [4, 5, 6]))
    group3 = inputs.get('group3')

    if group3 is not None:
        group3 = np.array(group3)
        res = tukey_hsd(group1, group2, group3)
    else:
        res = tukey_hsd(group1, group2)

    return {
        'result': {
            'statistic': float(res.statistic),
            'pvalue': float(res.pvalue),
        }
    }
