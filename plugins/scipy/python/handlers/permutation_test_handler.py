import numpy as np
from scipy.stats import permutation_test


def handle_permutation_test(params, inputs, request_id):
    sample1 = np.array(inputs.get('sample1', [1, 2, 3]))
    sample2 = np.array(inputs.get('sample2', [4, 5, 6]))
    statistic_func_type = params.get('statistic_func', 'mean_diff')
    n_resamples = int(params.get('n_resamples', 9999))
    alternative = params.get('alternative', 'two-sided')

    if statistic_func_type == 'mean_diff':
        def statistic_func(x, y, axis):
            return np.mean(x, axis=axis) - np.mean(y, axis=axis)
    elif statistic_func_type == 'median_diff':
        def statistic_func(x, y, axis):
            return np.median(x, axis=axis) - np.median(y, axis=axis)
    else:
        def statistic_func(x, y, axis):
            return np.mean(x, axis=axis) - np.mean(y, axis=axis)

    res = permutation_test(
        (sample1, sample2),
        statistic_func,
        n_resamples=n_resamples,
        alternative=alternative
    )

    return {
        'result': {
            'statistic': float(res.statistic),
            'pvalue': float(res.pvalue),
            'null_distribution': res.null_distribution.tolist(),
        }
    }
