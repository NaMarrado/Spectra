import numpy as np
from scipy.stats import cramervonmises


def handle_cramervonmises(params, inputs, request_id):
    data = np.array(inputs.get('data', [1, 2, 3, 4, 5]))
    cdf_type = params.get('cdf', 'norm')

    cdf_map = {
        'norm': 'norm',
        'expon': 'expon',
        'uniform': 'uniform',
    }
    cdf = cdf_map.get(cdf_type, 'norm')

    statistic, pvalue = cramervonmises(data, cdf)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue),
        }
    }
