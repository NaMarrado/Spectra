from scipy.stats import combine_pvalues


def handle_combine_pvalues(params, inputs, request_id):
    pvalues = inputs.get('pvalues', [])
    method = params.get('method', 'fisher')

    statistic, combined_pvalue = combine_pvalues(pvalues, method=method)
    return {'result': {'statistic': float(statistic), 'combined_pvalue': float(combined_pvalue)}}
