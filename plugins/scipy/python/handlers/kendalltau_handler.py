from scipy.stats import kendalltau


def handle_kendalltau(params, inputs, request_id):
    x = inputs.get('x', [])
    y = inputs.get('y', [])
    statistic, pvalue = kendalltau(x, y)
    return {'result': {'statistic': float(statistic), 'pvalue': float(pvalue)}}
