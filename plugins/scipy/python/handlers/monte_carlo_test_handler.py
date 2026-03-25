import numpy as np
from scipy.stats import monte_carlo_test


def handle_monte_carlo_test(params, inputs, request_id):
    data = np.array(inputs.get('data', [1, 2, 3, 4, 5]))
    statistic_func_type = params.get('statistic_func', 'mean')
    n_resamples = int(params.get('n_resamples', 9999))
    dist_type = params.get('dist', 'norm')

    if statistic_func_type == 'mean':
        def statistic_func(x, axis):
            return np.mean(x, axis=axis)
    elif statistic_func_type == 'median':
        def statistic_func(x, axis):
            return np.median(x, axis=axis)
    elif statistic_func_type == 'std':
        def statistic_func(x, axis):
            return np.std(x, axis=axis)
    else:
        def statistic_func(x, axis):
            return np.mean(x, axis=axis)

    dist_map = {
        'norm': 'norm',
        'expon': 'expon',
    }
    dist = dist_map.get(dist_type, 'norm')

    res = monte_carlo_test(
        data,
        statistic_func,
        n_resamples=n_resamples,
        distribution=dist
    )

    return {
        'result': {
            'statistic': float(res.statistic),
            'pvalue': float(res.pvalue),
        }
    }
