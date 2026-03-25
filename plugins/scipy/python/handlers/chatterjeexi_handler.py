from scipy.stats import chatterjeexi


def handle_chatterjeexi(params, inputs, request_id):
    x = inputs.get('x', [])
    y = inputs.get('y', [])
    statistic, pvalue = chatterjeexi(x, y)
    return {'result': {'statistic': float(statistic), 'pvalue': float(pvalue)}}
