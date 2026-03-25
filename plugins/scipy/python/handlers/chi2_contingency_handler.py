import numpy as np
from scipy import stats

def handle_chi2_contingency(params, inputs, request_id):
    table_data = inputs.get('table', {})
    table = np.array(table_data.get('data', []))

    chi2, pvalue, dof, expected = stats.chi2_contingency(table)

    return {
        'result': {
            'statistic': float(chi2),
            'pvalue': float(pvalue),
            'dof': int(dof),
            'expected': expected.tolist()
        }
    }
