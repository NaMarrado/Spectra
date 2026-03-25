import numpy as np
from scipy.stats import goodness_of_fit


def handle_goodness_of_fit(params, inputs, request_id):
    data = np.array(inputs.get('data', [1, 2, 3, 4, 5]))
    dist_type = params.get('dist', 'norm')
    n_mc_samples = int(params.get('n_mc_samples', 9999))

    dist_map = {
        'norm': 'norm',
        'expon': 'expon',
        'uniform': 'uniform',
    }
    dist = dist_map.get(dist_type, 'norm')

    res = goodness_of_fit(dist, data, n_mc_samples=n_mc_samples)

    return {
        'result': {
            'statistic': float(res.statistic),
            'pvalue': float(res.pvalue),
            'null_distribution': res.null_distribution.tolist(),
        }
    }
