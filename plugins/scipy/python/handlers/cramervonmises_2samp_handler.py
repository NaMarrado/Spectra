import numpy as np
from scipy.stats import cramervonmises_2samp


def handle_cramervonmises_2samp(params, inputs, request_id):
    x = np.array(inputs.get('x', [1, 2, 3]))
    y = np.array(inputs.get('y', [4, 5, 6]))

    statistic, pvalue = cramervonmises_2samp(x, y)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue),
        }
    }
