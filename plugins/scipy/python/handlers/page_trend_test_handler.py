import numpy as np
from scipy.stats import page_trend_test


def handle_page_trend_test(params, inputs, request_id):
    data = np.array(inputs.get('data', [[1, 2, 3], [4, 5, 6]]))
    method = params.get('method', 'auto')

    statistic, pvalue, method_used = page_trend_test(data, method=method)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue),
            'method': str(method_used),
        }
    }
