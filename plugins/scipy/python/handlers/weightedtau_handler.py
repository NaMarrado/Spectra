from scipy.stats import weightedtau


def handle_weightedtau(params, inputs, request_id):
    x = inputs.get('x', [])
    y = inputs.get('y', [])
    statistic, pvalue = weightedtau(x, y)
    return {'result': {'statistic': float(statistic), 'pvalue': float(pvalue)}}
