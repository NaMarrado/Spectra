import numpy as np
from scipy import stats

def handle_kruskal(params, inputs, request_id):
    group1_data = inputs.get('group1', {})
    group1 = np.array(group1_data.get('data', []))

    group2_data = inputs.get('group2', {})
    group2 = np.array(group2_data.get('data', []))

    group3_data = inputs.get('group3', {})
    groups = [group1, group2]
    if group3_data:
        group3 = np.array(group3_data.get('data', []))
        groups.append(group3)

    statistic, pvalue = stats.kruskal(*groups)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue)
        }
    }
