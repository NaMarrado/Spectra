from scipy.stats import somersd


def handle_somersd(params, inputs, request_id):
    x = inputs.get('x', [])
    y = inputs.get('y', [])
    statistic, pvalue = somersd(x, y)
    return {'result': {'statistic': float(statistic), 'pvalue': float(pvalue)}}
