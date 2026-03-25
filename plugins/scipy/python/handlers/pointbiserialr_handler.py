from scipy.stats import pointbiserialr


def handle_pointbiserialr(params, inputs, request_id):
    x = inputs.get('x', [])
    y = inputs.get('y', [])
    statistic, pvalue = pointbiserialr(x, y)
    return {'result': {'statistic': float(statistic), 'pvalue': float(pvalue)}}
