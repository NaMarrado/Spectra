import numpy as np
from scipy import stats

def handle_ttest(params, inputs, request_id):
    sample1_data = inputs.get('sample1', {})
    sample1 = np.array(sample1_data.get('data', []))

    test_type = params.get('test_type', 'independent')
    alternative = params.get('alternative', 'two-sided')

    if test_type == 'independent':
        sample2_data = inputs.get('sample2', {})
        sample2 = np.array(sample2_data.get('data', []))
        statistic, pvalue = stats.ttest_ind(sample1, sample2, alternative=alternative)
    elif test_type == 'one_sample':
        popmean = float(params.get('popmean', 0))
        statistic, pvalue = stats.ttest_1samp(sample1, popmean, alternative=alternative)

    return {
        'result': {
            'statistic': float(statistic),
            'pvalue': float(pvalue),
            'test_type': test_type,
            'alternative': alternative
        }
    }
