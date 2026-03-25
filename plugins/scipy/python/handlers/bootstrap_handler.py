from scipy.stats import bootstrap
import numpy as np


def handle_bootstrap(params, inputs, request_id):
    data = inputs.get('data', [])
    statistic_name = params.get('statistic', 'mean')
    n_resamples = params.get('n_resamples', 9999)
    confidence_level = params.get('confidence_level', 0.95)

    statistic_funcs = {
        'mean': np.mean,
        'median': np.median,
        'std': np.std,
    }
    statistic_func = statistic_funcs[statistic_name]

    rng = np.random.default_rng()
    res = bootstrap((data,), statistic_func, n_resamples=n_resamples, confidence_level=confidence_level, random_state=rng)

    return {'result': {'ci_low': float(res.confidence_interval.low), 'ci_high': float(res.confidence_interval.high), 'standard_error': float(res.standard_error)}}
