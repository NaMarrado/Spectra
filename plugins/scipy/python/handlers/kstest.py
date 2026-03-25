import numpy as np
from scipy import stats

DISTRIBUTIONS = {
    'norm': stats.norm,
    'uniform': stats.uniform,
    'expon': stats.expon,
}

def handle_kstest(params, inputs, request_id):
    sample_data = inputs.get('sample', {})
    sample = np.array(sample_data.get('data', []))

    distribution = params.get('distribution', 'norm')
    dist = DISTRIBUTIONS[distribution]

    statistic, pvalue = stats.kstest(sample, dist.cdf)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue),
            'distribution': distribution,
            'test': 'kolmogorov-smirnov'
        }
    }
